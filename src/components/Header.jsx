import { TOTAL_STEPS } from '../data/phases'

export default function Header({ user, totalDone, estimatedScore, syncing, onLogout }) {
  return (
    <div style={{ padding: '10px 18px 8px', borderBottom: '0.5px solid #3a3a3a', background: '#1f1f1f', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
      <div>
        <div style={{ fontSize: 15, fontWeight: 600, color: '#fff', display: 'flex', alignItems: 'center', gap: 6 }}>
          🛡️ Eldib & Co — Security Dashboard
          {syncing && <span style={{ fontSize: 10, color: '#666', fontWeight: 400 }}>syncing…</span>}
        </div>
        <div style={{ fontSize: 11, color: '#888', marginTop: 1 }}>
          M365 Business Premium · 10 phases · {TOTAL_STEPS} steps
          {user && <span style={{ color: '#4fc3f7', marginLeft: 8 }}>· {user.email}</span>}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
        <Stat n={totalDone}                    label="Done"      />
        <Stat n={TOTAL_STEPS - totalDone}      label="Remaining" />
        <Stat n={estimatedScore}               label="Est. score" accent />
        {user && (
          <button onClick={onLogout}
            style={{ fontSize: 11, padding: '4px 10px', borderRadius: 6, border: '0.5px solid #3a3a3a', background: '#2a2a2a', color: '#b3b3b3', cursor: 'pointer' }}>
            Sign out
          </button>
        )}
      </div>
    </div>
  )
}

function Stat({ n, label, accent }) {
  return (
    <div style={{ background: '#2a2a2a', borderRadius: 6, padding: '4px 10px', textAlign: 'center', border: accent ? '0.5px solid #185fa5' : 'none' }}>
      <div style={{ fontSize: 16, fontWeight: 600, color: accent ? '#4fc3f7' : '#fff' }}>{n}</div>
      <div style={{ fontSize: 10, color: '#888' }}>{label}</div>
    </div>
  )
}
