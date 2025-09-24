
The backend is a demo server. For the frontend mock-create-payment POST endpoint, add this route to backend/index.js:

app.post('/mock-create-payment', (req,res) => {
  // In real app, interact with Sapphire contract
  console.log('mock payment', req.body);
  return res.json({ ok: true, txId: 'demo-tx-' + Date.now() });
});
