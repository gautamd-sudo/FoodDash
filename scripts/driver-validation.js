const API_URL = 'http://localhost:3001';

async function testDriverFlow() {
  console.log('--- STARTING DRIVER MODULE VALIDATION ---');
  let hasErrors = false;
  let driverToken = '';
  let adminToken = '';
  let driverProfileId = '';

  try {
    // 1. Authenticate Admin
    console.log('\n[1] Authenticating Admin...');
    let res = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin3@example.com', password: 'password123' })
    });
    let body = await res.json();
    if (res.status === 401 || res.status === 404) {
      console.log('Admin not found, registering admin...');
      res = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: 'admin3@example.com', 
          password: 'password123',
          name: 'Admin User',
          phone: '+1234567890',
          role: 'ADMIN'
        })
      });
      body = await res.json();
    }
    let data = body.data || body;
    if (!res.ok && res.status !== 201) throw new Error(`Admin login/register failed: ${JSON.stringify(body)}`);
    adminToken = data.accessToken;
    console.log('✓ Admin authenticated.');

    // 2. Register new Driver user if not exists or just login
    console.log('\n[2] Authenticating Driver...');
    res = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'driver_new2@example.com', password: 'password123' })
    });
    body = await res.json();
    if (res.status === 401 || res.status === 404) {
      console.log('Driver not found, registering user...');
      res = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: 'driver_new2@example.com', 
          password: 'password123',
          name: 'New Driver',
          phone: '+1234567890',
          role: 'DRIVER'
        })
      });
      body = await res.json();
      if (!res.ok && res.status !== 201) throw new Error(`Driver user registration failed: ${JSON.stringify(body)}`);
    }
    data = body.data || body;
    driverToken = data.accessToken;
    console.log('✓ Driver authenticated.');

    // 3. Register Driver Profile
    console.log('\n[3] Registering Driver Profile...');
    res = await fetch(`${API_URL}/api/drivers/register`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${driverToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        personalDetails: {
          fullName: 'New Driver',
          dateOfBirth: '1990-01-01',
          phoneNumber: '+1234567890',
          address: '123 Driver St'
        },
        vehicleInfo: {
          make: 'Toyota',
          model: 'Prius',
          year: 2020,
          color: 'Silver',
          licensePlate: 'ABC-123',
          registrationNumber: 'REG-987'
        },
        drivingLicense: {
          number: 'DL-456789',
          expiryDate: '2030-01-01',
          frontImageUrl: 'http://example.com/dl-front.jpg',
          backImageUrl: 'http://example.com/dl-back.jpg'
        },
        identityDocuments: {
          type: 'PASSPORT',
          number: 'P-12345',
          frontImageUrl: 'http://example.com/id-front.jpg',
          backImageUrl: 'http://example.com/id-back.jpg'
        },
        bankAccountDetails: {
          accountName: 'New Driver',
          accountNumber: '1234567890',
          routingNumber: '098765432',
          bankName: 'Test Bank'
        }
      })
    });
    body = await res.json();
    data = body.data || body;
    if (res.status === 400 && body.message === 'Driver profile already exists for this user') {
      console.log('Driver profile already exists, fetching profile instead...');
      res = await fetch(`${API_URL}/api/drivers/profile`, {
        headers: { 'Authorization': `Bearer ${driverToken}` }
      });
      body = await res.json();
      data = body.data || body;
    } else if (!res.ok) {
      throw new Error(`Driver profile registration failed: ${JSON.stringify(body)}`);
    }
    driverProfileId = data._id || data.id;
    console.log(`✓ Driver profile created/fetched. ID: ${driverProfileId}, Status: ${data.status}`);

    // 4. Admin updates driver status to APPROVED
    console.log('\n[4] Admin approves driver...');
    res = await fetch(`${API_URL}/api/drivers/admin/${driverProfileId}/status`, {
      method: 'PATCH',
      headers: { 
        'Authorization': `Bearer ${adminToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ status: 'APPROVED' })
    });
    body = await res.json();
    data = body.data || body;
    if (!res.ok) throw new Error(`Admin approve driver failed: ${JSON.stringify(body)}`);
    console.log(`✓ Driver status updated. New Status: ${data.status}`);

    // 5. Driver goes online
    console.log('\n[5] Driver goes online...');
    res = await fetch(`${API_URL}/api/drivers/online`, {
      method: 'PATCH',
      headers: { 
        'Authorization': `Bearer ${driverToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ isOnline: true })
    });
    body = await res.json();
    data = body.data || body;
    if (!res.ok) throw new Error(`Driver go online failed: ${JSON.stringify(body)}`);
    console.log(`✓ Driver online status: ${data.isOnline}`);

    console.log('\n--- DRIVER MODULE VALIDATION SUCCESSFUL ---');
  } catch (err) {
    console.error('\n❌ VALIDATION ERROR:', err.message);
    hasErrors = true;
  }
  process.exit(hasErrors ? 1 : 0);
}
testDriverFlow();
