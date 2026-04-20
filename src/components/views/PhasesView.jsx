import { useState } from 'react'
import { PHASES } from '../../data/phases'
import Badge from '../Badge'

export default function PhasesView({ completed, onToggle, phaseStats }) {
  const [open, setOpen] = useState({ p0: true })
  const toggle = (id) => setOpen(p => ({ ...p, [id]: !p[id] }))

  return (
    <div>
      {PHASES.map(phase => {
        const stats = phaseStats[phase.id] ?? { done: 0, total: phase.steps.length, pct: 0 }
        const isOpen = !!open[phase.id]
        return (
          <div key={phase.id} style={{ marginBottom: 12, border: '0.5px solid #3a3a3a', borderRadius: 10, overflow: 'hidden' }}>

            {/* Phase header */}
            <div onClick={() => toggle(phase.id)}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', cursor: 'pointer', background: '#2a2a2a', userSelect: 'none' }}>
              <div style={{ width: 26, height: 26, borderRadius: '50%', background: phase.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 500, color: '#fff', flexShrink: 0 }}>
                {phase.num}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: '#fff' }}>{phase.name}</div>
                <div style={{ fontSize: 11, color: '#b3b3b3', marginTop: 1 }}>{phase.sub}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 60, height: 4, borderRadius: 2, background: '#1f1f1f', overflow: 'hidden' }}>
                  <div style={{ height: 4, width: `${stats.pct}%`, background: phase.color, borderRadius: 2, transition: 'width 0.3s' }} />
                </div>
                <span style={{ fontSize: 11, color: '#888', minWidth: 32 }}>{stats.done}/{stats.total}</span>
                <span style={{ fontSize: 11, color: '#888', transform: isOpen ? 'rotate(180deg)' : 'none', display: 'inline-block', transition: 'transform 0.2s' }}>▾</span>
              </div>
            </div>

            {/* Phase body */}
            {isOpen && (
              <div style={{ padding: '8px 12px 10px' }}>
                <div style={{ fontSize: 11, color: '#666', padding: '4px 7px', background: '#2a2a2a', borderRadius: 5, marginBottom: 8 }}>
                  {phase.dep}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {phase.steps.map(step => (
                    <StepItem key={step.id} step={step} done={!!completed[step.id]} onToggle={() => onToggle(step.id)} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

function StepItem({ step, done, onToggle }) {
  return (
    <div onClick={onToggle}
      style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '7px 9px', borderRadius: 7, border: '0.5px solid #3a3a3a', background: done ? '#1b5e20' : '#1f1f1f', cursor: 'pointer', transition: 'background 0.15s' }}>
      {/* Checkbox */}
      <div style={{ width: 18, height: 18, borderRadius: 4, border: '0.5px solid #555', background: done ? '#1b5e20' : '#1f1f1f', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
        {done && <span style={{ fontSize: 11, color: '#66bb6a', fontWeight: 600 }}>✓</span>}
      </div>
      {/* Text */}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 12, fontWeight: 500, color: done ? '#66bb6a' : '#fff', textDecoration: done ? 'line-through' : 'none', opacity: done ? 0.8 : 1 }}>
          {step.name}
        </div>
        <div style={{ fontSize: 11, color: done ? '#66bb6a' : '#b3b3b3', marginTop: 1, lineHeight: 1.4 }}>
          {step.desc}
        </div>
      </div>
      {/* Right */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 3, flexShrink: 0 }}>
        <Badge type={step.badge} />
        <span style={{ fontSize: 10, color: '#666' }}>{step.effort}</span>
      </div>
    </div>
  )
}
