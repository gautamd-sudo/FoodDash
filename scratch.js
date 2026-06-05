fetch('http://localhost:3001/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'owner1@example.com', password: 'password123', name: 'Owner 1', role: 'RESTAURANT', phone: '1234567890' })
}).then(res => res.json()).then(console.log).catch(console.error);
