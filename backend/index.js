
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { nanoid } = require('nanoid');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// In-memory demo store for KYC hashes and disclosure requests
const kycStore = {}; // userAddress -> {kycHash, meta}
const disclosureRequests = {}; // id -> {requester, user, status}

// Register KYC hash (off-chain, as ROFL would manage)
app.post('/kyc/register', (req, res) => {
    const { user, kycHash, meta } = req.body;
    if (!user || !kycHash) return res.status(400).json({error: 'user and kycHash required'});
    kycStore[user.toLowerCase()] = { kycHash, meta, registeredAt: Date.now() };
    return res.json({ ok: true });
});

// Auditor requests disclosure (demo: just create request)
app.post('/kyc/request-disclosure', (req, res) => {
    const { requester, user } = req.body;
    if (!requester || !user) return res.status(400).json({error:'requester,user required'});
    const id = nanoid();
    disclosureRequests[id] = { requester, user: user.toLowerCase(), status: 'requested', createdAt: Date.now() };
    // In real ROFL, there would be policy evaluation, warrant checks, etc.
    return res.json({ id, status: disclosureRequests[id].status });
});

// Admin approves disclosure (demo endpoint)
app.post('/kyc/approve-disclosure', (req, res) => {
    const { id } = req.body;
    if (!id || !disclosureRequests[id]) return res.status(400).json({error:'invalid id'});
    disclosureRequests[id].status = 'approved';
    return res.json({ ok: true });
});

// Fetch KYC metadata (no secret) - auditors see hash only
app.get('/kyc/:user', (req, res) => {
    const user = (req.params.user || '').toLowerCase();
    return res.json(kycStore[user] || null);
});

app.get('/', (req, res) => {
    res.send('PrivPay backend running (demo).');
});

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => console.log('PrivPay backend (demo) listening on', PORT));


// ---- Demo helper: accept mock create-payment from frontend ----
app.post('/mock-create-payment', (req, res) => {
  console.log('MOCK CREATE PAYMENT', req.body);
  // in real flow: call Oasis RPC or contract wrapper to createPayment
  return res.json({ ok: true, txId: 'demo-tx-' + Date.now() });
});
