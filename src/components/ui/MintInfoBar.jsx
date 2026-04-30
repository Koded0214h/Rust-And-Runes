export default function MintInfoBar({ supply = '666', minted = '0', status = 'UPCOMING' }) {
  return (
    <div
      className="flex items-center gap-6 px-5 py-2.5 text-xs font-mono border-amber-rune"
      style={{ background: 'rgba(8,5,3,0.75)', backdropFilter: 'blur(8px)' }}
    >
      <span style={{ color: '#8B6914' }}>Supply</span>
      <span style={{ color: '#E8D5A3' }}>{minted} / {supply}</span>
      <span className="w-px h-3" style={{ background: 'rgba(212,130,26,0.3)' }} />
      <span style={{ color: '#8B6914' }}>Mint</span>
      <span style={{ color: '#FF6B1A' }}>{status}</span>
    </div>
  )
}
