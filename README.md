
# PrivPay - Confidential P2P Payments (Demo)

Demo build for Luma New Delhi Buildathon using Oasis Sapphire + ROFL.
This is a hackathon-ready scaffold, **not production**. It demonstrates:
- Confidential on-chain payment contract (Sapphire)
- Off-chain ROFL-based KYC hash store & selective disclosure
- Frontend (Vite + React + TypeScript + Tailwind) with Phantom wallet + QR pay demo
- Simple Node backend for KYC and auditor access

## Structure
- contracts/SapphirePayment.sol         -- Sapphire-compatible Solidity contract
- rofl/rofl.yaml                        -- ROFL demo config
- backend/                              -- Node/Express backend
- frontend/                             -- Vite + React + TS frontend
- README.md

## Quick start (dev/demo)

1. Smart contract (Sapphire devnet)
   - Use Oasis Sapphire tooling (see cheatsheet).
   - Compile and deploy `contracts/SapphirePayment.sol`.

2. Backend
   ```
   cd backend
   npm install
   NODE_ENV=development node index.js
   ```

3. Frontend
   ```
   cd frontend
   npm install
   npm run dev
   ```

## Notes
- The contract uses placeholder Sapphire helper functions (encrypt/sign). For a real deploy, install Oasis Sapphire SDK and adjust calls.
- The backend stores KYC hashes in-memory in this demo. Replace with DB for production and secure key management.
- Use this repo as a starting point for your hackathon demo.
