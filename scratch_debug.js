fetch('http://localhost:3001/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'owner1@example.com', password: 'password123' })
}).then(res => res.json()).then(async authData => {
  let token = authData.data.accessToken;
  let res = await fetch('http://localhost:3001/api/restaurants');
  let rData = await res.json();
  let rId = rData.data[rData.data.length - 1]._id;
  
  let mRes = await fetch(`http://localhost:3001/api/menus`, {
      method: 'POST',
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
          restaurantId: rId,
          name: "Pizza",
          description: "Cheese pizza",
          price: 15,
          category: "Mains",
          isAvailable: true,
          imageUrl: "http://example.com/pizza.jpg"
      })
  });
  console.log(await mRes.json());
});
