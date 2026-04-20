import { BADGE_CONFIG } from '../data/phases'

export default function Badge({ type }) {
  const cfg = BADGE_CONFIG[type] ?? BADGE_CONFIG.free
  return (
    <span style={{ background: cfg.bg, color: cfg.color, fontSize: 10, padding: '1px 6px', borderRadius: 8, fontWeight: 500, whiteSpace: 'nowrap' }}>
      {cfg.label}
    </span>
  )
}
