export default function ProgressStrip({ pct }) {
  return (
    <div style={{ padding: '8px 18px', borderBottom: '0.5px solid #3a3a3a', background: '#2a2a2a' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 11, color: '#b3b3b3', minWidth: 110 }}>Overall progress</span>
        <div style={{ flex: 1, height: 7, background: '#1f1f1f', borderRadius: 4, overflow: 'hidden', border: '0.5px solid #3a3a3a' }}>
          <div style={{ height: 7, width: `${pct}%`, background: '#1d9e75', borderRadius: 4, transition: 'width 0.4s ease' }} />
        </div>
        <span style={{ fontSize: 12, fontWeight: 500, color: '#b3b3b3', minWidth: 34, textAlign: 'right' }}>{pct}%</span>
      </div>
    </div>
  )
}
