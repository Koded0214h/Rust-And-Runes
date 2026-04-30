import { useState } from 'react'

export default function WalletButton() {
  const [connected, setConnected] = useState(false)
  const [address, setAddress] = useState('')

  const handleConnect = async () => {
    if (typeof window.ethereum === 'undefined') {
      alert('No wallet detected. Install MetaMask.')
      return
    }
    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
      setAddress(accounts[0])
      setConnected(true)
    } catch (err) {
      console.error('Wallet connect failed:', err)
    }
  }

  return (
    <button
      onClick={handleConnect}
      className="btn-rune px-8 py-4 text-sm uppercase tracking-[0.2em] font-body"
    >
      {connected
        ? <span className="font-mono text-xs" style={{ color: '#D4821A' }}>
            {address.slice(0, 6)}…{address.slice(-4)}
          </span>
        : 'Connect Wallet'
      }
    </button>
  )
}
