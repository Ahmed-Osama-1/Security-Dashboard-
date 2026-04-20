const TABS = [
  { id: 'phases',      label: 'All phases'        },
  { id: 'concepts',    label: 'Concepts map'       },
  { id: 'stepbystep',  label: 'Step-by-step guide' },
  { id: 'pending',     label: 'Not done only'      },
]

export default function ViewTabs({ active, onChange, onReset }) {
  return (
    <div style={{ display: 'flex', gap: 4, padding: '7px 18px', borderBottom: '0.5px solid #3a3a3a', flexWrap: 'wrap', alignItems: 'center' }}>
      {TABS.map(t => (
        <button key={t.id} onClick={() => onChange(t.id)}
          style={{ fontSize: 11, padding: '4px 10px', borderRadius: 6, cursor: 'pointer', border: '0.5px solid #3a3a3a', background: active === t.id ? '#0d2b3b' : '#1f1f1f', color: active === t.id ? '#4fc3f7' : '#b3b3b3', fontWeight: active === t.id ? 600 : 400 }}>
          {t.label}
        </button>
      ))}
      <button onClick={onReset}
        style={{ fontSize: 11, padding: '4px 10px', borderRadius: 6, cursor: 'pointer', border: '0.5px solid #3a3a3a', background: '#1f1f1f', color: '#666', marginLeft: 4 }}>
        Reset progress
      </button>
    </div>
  )
}
