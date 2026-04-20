import { LEGEND } from '../../data/phases'

export default function Legend() {
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', padding: '7px 18px', borderTop: '0.5px solid #3a3a3a', fontSize: 11, color: '#666' }}>
      {LEGEND.map((l, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: l.color }} />
          {l.label}
        </div>
      ))}
    </div>
  )
}
