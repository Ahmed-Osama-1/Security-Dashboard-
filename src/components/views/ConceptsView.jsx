import { CONCEPTS } from '../../data/concepts'

export default function ConceptsView() {
  return (
    <div>
      <div style={{ fontSize: 12, color: '#b3b3b3', marginBottom: 12 }}>
        How each concept depends on and enables the next. Everything flows from Identity (Phase 1) as the foundation.
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 8 }}>
        {CONCEPTS.map((c, i) => (
          <div key={i} style={{ border: '0.5px solid #3a3a3a', borderRadius: 8, padding: '10px 12px', background: '#1f1f1f' }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: c.color, marginBottom: 7 }}>{c.title}</div>
            {c.points.map((p, j) => (
              <div key={j} style={{ display: 'flex', gap: 7, fontSize: 11, color: '#b3b3b3', padding: '3px 0', borderBottom: j < c.points.length - 1 ? '0.5px solid #2a2a2a' : 'none', alignItems: 'flex-start' }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: c.color, flexShrink: 0, marginTop: 4 }} />
                <span>{p}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
