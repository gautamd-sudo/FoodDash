import { ApiClient } from '@fooddash/api-client';
import { io } from 'socket.io-client';
import axios from 'axios';
import { setTimeout } from 'timers/promises';

const API_URL = 'http://localhost:3000';
const apiClientAdmin = new ApiClient(API_URL);
const apiClientCustomer = new ApiClient(API_URL);
const apiClientRestaurant = new ApiClient(API_URL);
const apiClientDriver = new ApiClient(API_URL);

async function registerAndLogin(api: ApiClient, role: string, emailPrefix: string) {
  const email = `${emailPrefix}_${Date.now()}@example.com`;
  const password = 'Password123!';
  
  await axios.post(`${API_URL}/api/auth/register`, {
    email,
    password,
    firstName: role,
    lastName: 'Test',
    phone: '+1234567890',
    role
  });

  const { data } = await axios.post(`${API_URL}/api/auth/login`, {
    email,
    password
  });
  
  api.setTokens(data.tokens.accessToken, data.tokens.refreshToken);
  return { user: data.user, token: data.tokens.accessToken };
}

async function runValidation() {
  console.log('--- Starting Delivery Flow Validation ---');
  
  try {
    // 1. Setup Users
    console.log('1. Setting up users (Admin, Customer, Restaurant, Driver)...');
    
    const admin = await registerAndLogin(apiClientAdmin, 'ADMIN', 'admin');
    const customer = await registerAndLogin(apiClientCustomer, 'CUSTOMER', 'customer');
    const restaurantOwner = await registerAndLogin(apiClientRestaurant, 'RESTAURANT_OWNER', 'restaurant');
    const driver = await registerAndLogin(apiClientDriver, 'DRIVER', 'driver');
    
    console.log('   Users created successfully.');

    // 2. Setup Restaurant
    console.log('2. Setting up restaurant...');
    const restRes = await axios.post(`${API_URL}/api/restaurants`, {
      name: `Test Restaurant ${Date.now()}`,
      description: 'Test Description',
      address: {
        street: '123 Test St',
        city: 'Test City',
        state: 'TS',
        zipCode: '12345',
        coordinates: { lat: 40.7128, lng: -74.0060 }
      },
      cuisineType: ['Test'],
      averagePreparationTime: 15
    }, { headers: { Authorization: `Bearer ${admin.token}` } });
    
    const restaurantId = restRes.data._id;
    
    // Assign restaurant to owner
    await axios.patch(`${API_URL}/api/users/${restaurantOwner.user.id}/restaurant`, {
      restaurantId
    }, { headers: { Authorization: `Bearer ${admin.token}` } });
    
    console.log(`   Restaurant created: ${restaurantId}`);

    // Setup Menu
    const menuRes = await axios.post(`${API_URL}/api/menus`, {
      restaurantId,
      name: 'Test Burger',
      description: 'A delicious test burger',
      price: 15,
      category: 'Mains',
      isAvailable: true
    }, { headers: { Authorization: `Bearer ${restaurantOwner.token}` } });
    const menuItemId = menuRes.data._id;
    
    // 3. Customer places order
    console.log('3. Customer places order...');
    await axios.post(`${API_URL}/api/carts/items`, {
      restaurantId,
      menuItemId,
      quantity: 1,
      price: 15
    }, { headers: { Authorization: `Bearer ${customer.token}` } });
    
    const orderRes = await axios.post(`${API_URL}/api/orders`, {
      paymentMethodId: 'pm_card_visa' // mock payment
    }, { headers: { Authorization: `Bearer ${customer.token}` } });
    
    const orderId = orderRes.data._id;
    console.log(`   Order placed: ${orderId}`);
    
    // 4. Restaurant accepts order
    console.log('4. Restaurant accepts order...');
    await axios.patch(`${API_URL}/api/orders/${orderId}/status`, {
      status: 'CONFIRMED'
    }, { headers: { Authorization: `Bearer ${restaurantOwner.token}` } });
    console.log('   Order CONFIRMED.');

    // 5. Driver goes online
    console.log('5. Driver goes online...');
    await axios.patch(`${API_URL}/api/drivers/status`, {
      status: 'ONLINE',
      location: { lat: 40.7129, lng: -74.0061 }
    }, { headers: { Authorization: `Bearer ${driver.token}` } });
    console.log('   Driver ONLINE.');

    // Connect Driver Socket
    const driverSocket = io(API_URL, {
      extraHeaders: {
        Authorization: `Bearer ${driver.token}`
      }
    });

    driverSocket.on('connect', () => {
      console.log('   Driver socket connected.');
    });

    let assignedOrderId = null;
    driverSocket.on('orderAssigned', (data) => {
      console.log(`   Event: orderAssigned received for order: ${data.orderId}`);
      assignedOrderId = data.orderId;
    });

    // 6. Restaurant marks ready
    console.log('6. Restaurant marks ready...');
    await axios.patch(`${API_URL}/api/orders/${orderId}/status`, {
      status: 'READY_FOR_PICKUP'
    }, { headers: { Authorization: `Bearer ${restaurantOwner.token}` } });
    console.log('   Order READY_FOR_PICKUP. Dispatch should trigger.');

    // Wait for dispatch
    console.log('   Waiting for dispatch...');
    for (let i = 0; i < 10; i++) {
      if (assignedOrderId === orderId) break;
      await setTimeout(1000);
    }
    
    if (assignedOrderId !== orderId) {
      throw new Error('Driver was not assigned the order by dispatch engine.');
    }
    
    // 7. Driver accepts
    console.log('7. Driver accepts order...');
    await axios.post(`${API_URL}/api/dispatch/${orderId}/accept`, {}, {
      headers: { Authorization: `Bearer ${driver.token}` }
    });
    console.log('   Driver accepted order.');

    // 8. Driver picks up order
    console.log('8. Driver picks up order...');
    await axios.patch(`${API_URL}/api/orders/${orderId}/status`, {
      status: 'PICKED_UP'
    }, { headers: { Authorization: `Bearer ${driver.token}` } });
    console.log('   Order PICKED_UP.');

    // 9. Driver delivers order
    console.log('9. Driver delivers order...');
    await axios.patch(`${API_URL}/api/orders/${orderId}/status`, {
      status: 'DELIVERED'
    }, { headers: { Authorization: `Bearer ${driver.token}` } });
    console.log('   Order DELIVERED.');
    
    // Check Analytics
    console.log('10. Checking analytics...');
    const analyticsRes = await axios.get(`${API_URL}/api/analytics/delivery`, {
      headers: { Authorization: `Bearer ${admin.token}` }
    });
    console.log('   Analytics:', analyticsRes.data);
    
    console.log('--- Delivery Flow Validation SUCCESS ---');
    driverSocket.disconnect();
    process.exit(0);
  } catch (error: any) {
    console.error('Validation Failed:', error.response?.data || error.message);
    process.exit(1);
  }
}

runValidation();
