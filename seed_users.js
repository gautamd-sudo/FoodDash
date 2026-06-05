async function seed() {
  const login = async (email, password) => {
    let res = await fetch('http://localhost:3001/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return (await res.json()).data;
  };
  
  let ownerData = await login('owner1@example.com', 'password123');
  
  if (ownerData && ownerData.accessToken) {
    let token = ownerData.accessToken;
    let res = await fetch('http://localhost:3001/api/restaurants');
    let rData = await res.json();
    let rId;
    if (rData && rData.data && rData.data.length > 0) {
      rId = rData.data[rData.data.length - 1]._id || rData.data[rData.data.length - 1].id;
    } else {
      console.log('No restaurants found. Creating one...');
      res = await fetch('http://localhost:3001/api/restaurants', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: "Test Restaurant",
          address: "123 Main St",
          location: { lat: 0, lng: 0 },
          cuisineType: ["Italian"],
          isOpen: true,
          deliveryFee: 5,
          estimatedDeliveryTime: 30,
          minimumOrderAmount: 10,
          commissionRate: 15,
          imageUrl: "http://example.com/image.jpg"
        })
      });
      let data = (await res.json()).data;
      if (data) rId = data._id || data.id;
    }
    
    if (rId) {
        console.log('Got restaurant ID:', rId);
        // Create Menu Category
        let cRes = await fetch(`http://localhost:3001/api/menus/categories`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                restaurantId: rId,
                name: "Mains",
                description: "Main dishes"
            })
        });
        let cData = (await cRes.json()).data;
        console.log('Create Category:', cData ? cData.name : 'Failed');
        let categoryId = cData ? (cData._id || cData.id) : null;
        
        if (categoryId) {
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
                    category: categoryId,
                    isAvailable: true,
                    imageUrl: "http://example.com/pizza.jpg"
                })
            });
            let mData = (await mRes.json()).data;
            console.log('Create Menu Item:', mData ? mData.name : 'Failed');
        }
    }
  }
}
seed();
