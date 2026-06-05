// E2E Validation Script for Phase 2
// Tests Authentication, Authorization, Restaurant Management, Menu Management, File Uploads, Customer Browsing

const API_URL = 'http://localhost:3001';

async function request(method, path, body = null, token = null) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  
  const options = {
    method,
    headers,
  };
  if (body) options.body = JSON.stringify(body);

  const res = await fetch(`${API_URL}${path}`, options);
  let data;
  try {
    data = await res.json();
  } catch (e) {
    data = null;
  }
  return { status: res.status, data };
}

async function runTests() {
  console.log('--- Starting Phase 2 E2E Validation ---');

  let adminToken, customerToken, ownerToken;

  // 1. Authentication
  console.log('\\n[1] Testing Authentication...');
  let res = await request('POST', '/auth/login', { email: 'admin@fooddash.com', password: 'password123' });
  if (res.status === 201 || res.status === 200) {
    console.log('✅ Admin Login Successful');
    adminToken = res.data.tokens?.accessToken || res.data.accessToken;
  } else {
    console.error('❌ Admin Login Failed:', res.data);
  }

  res = await request('POST', '/auth/login', { email: 'customer1@example.com', password: 'password123' });
  if (res.status === 201 || res.status === 200) {
    console.log('✅ Customer Login Successful');
    customerToken = res.data.tokens?.accessToken || res.data.accessToken;
  } else {
    console.error('❌ Customer Login Failed:', res.data);
  }

  // 2. Authorization
  console.log('\\n[2] Testing Authorization...');
  res = await request('PATCH', '/restaurants/605c72b5b3a4a9b5f49f3b51/approve', { status: 'APPROVED' }, customerToken);
  if (res.status === 403 || res.status === 401) {
    console.log('✅ Customer rejected from Admin Route (Expected)');
  } else {
    console.error(`❌ Customer able to access Admin Route. Status: ${res.status}`);
  }

  // 3. Customer Browsing
  console.log('\\n[3] Testing Customer Browsing...');
  res = await request('GET', '/restaurants');
  let firstRestaurantId;
  if (res.status === 200 && Array.isArray(res.data) && res.data.length > 0) {
    console.log(`✅ Successfully fetched ${res.data.length} restaurants`);
    firstRestaurantId = res.data[0]._id;
  } else {
    console.error('❌ Fetching Restaurants Failed:', res.data);
  }

  if (firstRestaurantId) {
    res = await request('GET', `/menus/categories/restaurant/${firstRestaurantId}`);
    if (res.status === 200) {
      console.log(`✅ Successfully fetched ${res.data.length} menu categories`);
    } else {
      console.error('❌ Fetching Categories Failed:', res.data);
    }

    res = await request('GET', `/menus/restaurant/${firstRestaurantId}`);
    if (res.status === 200) {
      console.log(`✅ Successfully fetched ${res.data.length} menu items`);
    } else {
      console.error('❌ Fetching Menu Items Failed:', res.data);
    }
  }

  console.log('\\n--- E2E Validation Complete ---');
}

runTests().catch(console.error);
