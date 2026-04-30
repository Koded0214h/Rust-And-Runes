export default function MintButton({ children = 'Mint Your Golem', onClick, className = '' }) {
  return (
    <button
      onClick={onClick}
      className={`btn-rune px-8 py-4 text-sm uppercase tracking-[0.2em] font-body cursor-pointer relative overflow-hidden group ${className}`}
    >
      <span className="relative z-10">{children}</span>
      {/* Amber pulse glow on hover */}
      <span
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{ background: 'radial-gradient(ellipse at center, rgba(212,130,26,0.15) 0%, transparent 70%)' }}
      />
    </button>
  )
}
