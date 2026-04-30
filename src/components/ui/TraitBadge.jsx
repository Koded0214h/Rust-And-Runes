const RARITY_COLORS = {
  Common:    '#8B6914',
  Uncommon:  '#D4821A',
  Rare:      '#FF6B1A',
  Legendary: '#8B1A1A',
}

export default function TraitBadge({ rarity = 'Common', label }) {
  const color = RARITY_COLORS[rarity] || RARITY_COLORS.Common
  return (
    <span
      className="inline-block px-3 py-1 text-xs font-body uppercase tracking-rune"
      style={{
        background: 'rgba(8,5,3,0.8)',
        border: `1px solid ${color}`,
        color,
      }}
    >
      {label || rarity}
    </span>
  )
}
