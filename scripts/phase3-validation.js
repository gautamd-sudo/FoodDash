const API_URL = 'http://localhost:3001';

async function validatePhase3() {
  console.log('--- STARTING PHASE 3 VALIDATION ---');
  let hasErrors = false;
  let customerToken = '';
  let restaurantToken = '';
  let customerId = '';
  let restaurantId = '';
  let addressId = '';

  try {
    // 1. Authenticate Customer
    console.log('\n[1] Authenticating Customer...');
    let res = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'customer1@example.com', password: 'password123' })
    });
    let body = await res.json();
    let data = body.data || body;
    if (!res.ok) throw new Error(`Customer login failed: ${JSON.stringify(body)}`);
    customerToken = data.accessToken;
    customerId = data.user.id;
    console.log('✓ Customer authenticated.');
    
    // Fetch Customer Addresses
    console.log('\n[1a] Fetching Customer Addresses...');
    let addrRes = await fetch(`${API_URL}/api/addresses`, {
      headers: { 'Authorization': `Bearer ${customerToken}` }
    });
    let addrBody = await addrRes.json();
    if (addrBody.data && addrBody.data.length > 0) {
      addressId = addrBody.data[0]._id || addrBody.data[0].id;
      console.log('✓ Address fetched. ID:', addressId);
    } else {
      throw new Error('No addresses found for customer');
    }

    // 2. Authenticate Restaurant
    console.log('\n[2] Authenticating Restaurant...');
    res = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'owner1@example.com', password: 'password123' })
    });
    body = await res.json();
    data = body.data || body;
    if (!res.ok) throw new Error(`Restaurant login failed: ${JSON.stringify(body)}`);
    restaurantToken = data.accessToken;
    restaurantId = data.user.restaurantId;
    
    if (!restaurantId) {
      let rRes = await fetch(`${API_URL}/api/restaurants`);
      let rBody = await rRes.json();
      restaurantId = rBody.data[rBody.data.length - 1]._id || rBody.data[rBody.data.length - 1].id;
    }
    console.log('✓ Restaurant authenticated. ID:', restaurantId);

    // 3. Customer browses restaurants
    console.log('\n[3] Fetching Restaurants...');
    res = await fetch(`${API_URL}/api/restaurants`, {
      headers: { 'Authorization': `Bearer ${customerToken}` }
    });
    body = await res.json();
    data = body.data || body;
    if (!res.ok) throw new Error(`Fetch restaurants failed: ${JSON.stringify(body)}`);
    const restaurant = data.find(r => r.id === restaurantId || r._id === restaurantId);
    if (!restaurant) throw new Error('Could not find the target restaurant in the list.');
    console.log(`✓ Restaurants fetched. Selected: ${restaurant.name}`);

    // 4. Customer fetches menu
    console.log('\n[4] Fetching Menu...');
    res = await fetch(`${API_URL}/api/menus/restaurant/${restaurantId}`, {
      headers: { 'Authorization': `Bearer ${customerToken}` }
    });
    body = await res.json();
    data = body.data || body;
    if (!res.ok) throw new Error(`Fetch menu failed: ${JSON.stringify(body)}`);
    if (data.length === 0) {
      throw new Error('Menu is empty.');
    }
    const menuItem = data[0];
    console.log(`✓ Menu fetched. Selected item: ${menuItem.name}`);

    // 5. Manage Cart
    console.log('\n[5] Adding Item to Cart...');
    await fetch(`${API_URL}/api/carts`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${customerToken}` }
    });

    res = await fetch(`${API_URL}/api/carts/items`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${customerToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        menuItemId: menuItem._id || menuItem.id,
        quantity: 1,
        variants: [],
        addons: []
      })
    });
    body = await res.json();
    data = body.data || body;
    if (!res.ok) throw new Error(`Add to cart failed: ${JSON.stringify(body)}`);
    console.log('✓ Item added to cart.');

    // 6. Checkout Preview
    console.log('\n[6] Checkout Preview...');
    res = await fetch(`${API_URL}/api/checkout/preview`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${customerToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ addressId })
    });
    body = await res.json();
    data = body.data || body;
    if (!res.ok) throw new Error(`Checkout preview failed: ${JSON.stringify(body)}`);
    console.log(`✓ Checkout summary calculated. Total: $${data.summary ? data.summary.total : data.total}`);

    // 7. Create Order
    console.log('\n[7] Creating Order...');
    res = await fetch(`${API_URL}/api/orders`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${customerToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ addressId })
    });
    body = await res.json();
    data = body.data || body;
    if (!res.ok) throw new Error(`Create order failed: ${JSON.stringify(body)}`);
    const orderId = data._id || data.id;
    console.log(`✓ Order created. ID: ${orderId}`);

    // 8. Restaurant Receives Order
    console.log('\n[8] Restaurant checks orders...');
    res = await fetch(`${API_URL}/api/orders?restaurantId=${restaurantId}&type=current`, {
      headers: { 'Authorization': `Bearer ${restaurantToken}` }
    });
    body = await res.json();
    data = body.data || body;
    if (!res.ok) throw new Error(`Restaurant fetch orders failed: ${JSON.stringify(body)}`);
    
    const foundOrder = data.data.find(o => o._id === orderId || o.id === orderId);
    if (!foundOrder) throw new Error('Restaurant could not find the newly placed order.');
    console.log('✓ Order received by restaurant.');

    // 9. Restaurant Updates Status to CONFIRMED
    console.log('\n[9] Restaurant accepts order...');
    res = await fetch(`${API_URL}/api/orders/${orderId}/status`, {
      method: 'PATCH',
      headers: { 
        'Authorization': `Bearer ${restaurantToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ status: 'CONFIRMED' })
    });
    body = await res.json();
    data = body.data || body;
    if (!res.ok) throw new Error(`Accept order failed: ${JSON.stringify(body)}`);
    console.log('✓ Order status updated to CONFIRMED.');

    // 10. Check Timeline
    console.log('\n[10] Customer checks order timeline...');
    await new Promise(r => setTimeout(r, 1000));
    res = await fetch(`${API_URL}/api/timeline/${orderId}`, {
      headers: { 'Authorization': `Bearer ${customerToken}` }
    });
    body = await res.json();
    data = body.data || body;
    if (!res.ok) throw new Error(`Fetch timeline failed: ${JSON.stringify(body)}`);
    if (data.length < 2) {
      throw new Error(`Timeline events missing. Expected at least 2, got: ${JSON.stringify(data)}`);
    }
    console.log('✓ Timeline verified.');

    // 11. Check Analytics
    console.log('\n[11] Restaurant checks analytics...');
    res = await fetch(`${API_URL}/api/analytics/restaurant`, {
      headers: { 'Authorization': `Bearer ${restaurantToken}` }
    });
    body = await res.json();
    data = body.data || body;
    if (!res.ok) throw new Error(`Analytics failed: ${JSON.stringify(body)}`);
    console.log(`✓ Analytics returned. Orders Today: ${data.ordersToday}, Revenue: $${data.revenueToday}`);

    console.log('\n--- PHASE 3 VALIDATION SUCCESSFUL ---');

  } catch (err) {
    console.error('\n❌ VALIDATION ERROR:', err.message);
    hasErrors = true;
  }

  process.exit(hasErrors ? 1 : 0);
}

validatePhase3();
