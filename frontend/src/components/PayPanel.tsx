
import React, { useState } from 'react'

// NOTE: This demo does NOT perform real Sapphire encryption.
// Replace encryptPayload / signReceipt with real Sapphire SDK calls.

function fakeEncrypt(payload: string) {
  // base64 (demo)
  return btoa(payload)
}
function fakeSign(payload: string) {
  return btoa('sig:' + payload)
}

export default function PayPanel(){
  const [merchant, setMerchant] = useState('0xMerchantAddress')
  const [amount, setAmount] = useState('10')
  const [orderId, setOrderId] = useState('ORD-' + Math.floor(Math.random()*10000))
  const [status, setStatus] = useState('')

  async function handlePay(){
    setStatus('Preparing confidential payload...')
    const payload = JSON.stringify({ orderId, amount, note: 'Demo payment', timestamp: Date.now() })
    const encrypted = fakeEncrypt(payload)
    const signature = fakeSign(encrypted)

    setStatus('Sending transaction to chain (demo POST to local "contract")...')
    // In real demo, call Sapphire contract createPayment with encrypted blob
    await fetch('http://localhost:4001/mock-create-payment', { method: 'POST', body: JSON.stringify({
      merchant, amount, encrypted, signature
    }), headers: {'Content-Type':'application/json'} })

    setStatus('Payment created (demo). Show QR receipt or TX ID.')
  }

  return (
    <div className="card">
      <label>Merchant address<input value={merchant} onChange={e=>setMerchant(e.target.value)} /></label>
      <label>Amount<input value={amount} onChange={e=>setAmount(e.target.value)} /></label>
      <label>Order ID<input value={orderId} onChange={e=>setOrderId(e.target.value)} /></label>
      <button onClick={handlePay}>Pay Confidentially (Demo)</button>
      <div className="status">{status}</div>
    </div>
  )
}
