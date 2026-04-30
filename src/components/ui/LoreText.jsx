export default function LoreText({ children, className = '' }) {
  return (
    <p
      className={`lore-text text-lg leading-relaxed ${className}`}
      style={{ color: 'rgba(232,213,163,0.7)' }}
    >
      {children}
    </p>
  )
}
