async function seed() {
  const login = async (email, password) => {
    let res = await fetch('http://localhost:3001/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return (await res.json()).data;
  };
  
  let custData = await login('customer1@example.com', 'password123');
  
  if (custData && custData.accessToken) {
    let token = custData.accessToken;
    let res = await fetch('http://localhost:3001/api/addresses', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        title: "Home",
        addressLine1: "123 Customer St",
        city: "San Francisco",
        state: "CA",
        zipCode: "94105",
        country: "USA",
        isDefault: true
      })
    });
    let data = (await res.json());
    console.log('Create Address:', data.success ? 'Success' : data);
  }
}
seed();
