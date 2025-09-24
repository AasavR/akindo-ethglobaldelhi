
import React, { useState } from 'react'
import PayPanel from './components/PayPanel'

export default function App(){
  return (
    <div className="app">
      <header>
        <h1>PrivPay (Demo)</h1>
        <p>Confidential P2P payments using Oasis Sapphire (demo scaffolding)</p>
      </header>
      <main>
        <PayPanel />
      </main>
    </div>
  )
}
