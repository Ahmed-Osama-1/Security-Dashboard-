import { PHASES } from '../../data/phases'
import Badge from '../Badge'

export default function PendingView({ completed, onToggle }) {
  const pending = PHASES.flatMap(phase =>
    phase.steps
      .filter(step => !completed[step.id])
      .map(step => ({ ...step, phaseColor: phase.color, phaseName: phase.name, phaseNum: phase.num }))
  )

  if (pending.length === 0) {
    return (
      <div style={{ padding: '40px 20px', textAlign: 'center' }}>
        <div style={{ fontSize: 32, marginBottom: 10 }}>🎉</div>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#66bb6a', marginBottom: 4 }}>All steps complete!</div>
        <div style={{ fontSize: 12, color: '#888' }}>Target score: ~80/100</div>
      </div>
    )
  }

  // Group by phase
  const grouped = PHASES.map(phase => ({
    phase,
    steps: pending.filter(s => s.phaseNum === phase.num),
  })).filter(g => g.steps.length > 0)

  return (
    <div>
      <div style={{ fontSize: 12, color: '#b3b3b3', marginBottom: 10 }}>
        {pending.length} step{pending.length !== 1 ? 's' : ''} remaining across all phases.
      </div>
      {grouped.map(({ phase, steps }) => (
        <div key={phase.id} style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: phase.color, textTransform: 'uppercase', letterSpacing: 0.5, padding: '4px 0 6px' }}>
            Phase {phase.num} · {phase.name}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {steps.map(step => (
              <div key={step.id} onClick={() => onToggle(step.id)}
                style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '7px 9px', borderRadius: 7, border: '0.5px solid #3a3a3a', background: '#1f1f1f', cursor: 'pointer' }}>
                <div style={{ width: 18, height: 18, borderRadius: 4, border: '0.5px solid #555', background: '#1f1f1f', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: '#fff' }}>{step.name}</div>
                  <div style={{ fontSize: 11, color: '#b3b3b3', marginTop: 1, lineHeight: 1.4 }}>{step.desc}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 3, flexShrink: 0 }}>
                  <Badge type={step.badge} />
                  <span style={{ fontSize: 10, color: '#666' }}>{step.effort}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
