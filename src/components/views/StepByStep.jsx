import { useState } from 'react'
import { SBS_DATA } from '../../data/sbsData'

const PHASES_LIST = [
  { id: 'all', label: 'All phases',  color: null      },
  { id: 'p0',  label: 'Phase 0',    color: '#444441' },
  { id: 'p1',  label: 'Phase 1',    color: '#185FA5' },
  { id: 'p2',  label: 'Phase 2',    color: '#6a1b9a' },
  { id: 'p3',  label: 'Phase 3',    color: '#639922' },
  { id: 'p4',  label: 'Phase 4',    color: '#0f6e56' },
  { id: 'p5',  label: 'Phase 5',    color: '#e65100' },
  { id: 'p6',  label: 'Phase 6',    color: '#185FA5' },
  { id: 'p7',  label: 'Phase 7',    color: '#0277bd' },
  { id: 'p8',  label: 'Phase 8',    color: '#854F0B' },
  { id: 'p9',  label: 'Phase 9',    color: '#00695c' },
]

const BADGE_STYLE = {
  'CA Policy':  { bg: '#0d2b3b', color: '#4fc3f7' },
  'Intune':     { bg: '#1b3a1c', color: '#81c784' },
  'Intune MAM': { bg: '#1b3a1c', color: '#81c784' },
  'Defender':   { bg: '#3e2000', color: '#ffb74d' },
  'DNS':        { bg: '#2d1b3d', color: '#ce93d8' },
  'Purview':    { bg: '#01273a', color: '#81d4fa' },
  'SharePoint': { bg: '#01273a', color: '#81d4fa' },
  'Teams':      { bg: '#01273a', color: '#81d4fa' },
  'Entra ID':   { bg: '#3b0b15', color: '#ef9a9a' },
  'Entra GSA':  { bg: '#3b0b15', color: '#ef9a9a' },
  'Free':       { bg: '#1b5e20', color: '#66bb6a' },
  'Backup':     { bg: '#1b5e20', color: '#66bb6a' },
  'IR Plan':    { bg: '#1b5e20', color: '#66bb6a' },
  'Pilot':      { bg: '#1b5e20', color: '#66bb6a' },
}

function BadgeInline({ label }) {
  const s = BADGE_STYLE[label] ?? { bg: '#2a2a2a', color: '#888' }
  return (
    <span style={{ background: s.bg, color: s.color, fontSize: 10, padding: '1px 7px', borderRadius: 8, fontWeight: 500, whiteSpace: 'nowrap' }}>
      {label}
    </span>
  )
}

export default function StepByStep({ notesHook }) {
  const { getNote, hasNote, saveNote, deleteNote, saving } = notesHook
  const [filter, setFilter]       = useState('all')
  const [openCards, setOpenCards] = useState({})
  const [openNotes, setOpenNotes] = useState({})
  const [drafts, setDrafts]       = useState({})
  const [flashSaved, setFlash]    = useState({})

  const filtered = filter === 'all' ? SBS_DATA : SBS_DATA.filter(s => s.phase === filter)

  const groups = filtered.reduce((acc, item) => {
    if (!acc[item.phase]) acc[item.phase] = { label: item.phaseLabel, color: item.color, items: [] }
    acc[item.phase].items.push(item)
    return acc
  }, {})

  const toggleCard = (id) => setOpenCards(p => ({ ...p, [id]: !p[id] }))
  const toggleNote = (id, e) => { e.stopPropagation(); setOpenNotes(p => ({ ...p, [id]: !p[id] })) }

  const handleSave = (stepId) => {
    const text = drafts[stepId] ?? (getNote(stepId)?.text ?? '')
    saveNote(stepId, text)
    setDrafts(p => { const n = { ...p }; delete n[stepId]; return n })
    setFlash(p => ({ ...p, [stepId]: true }))
    setTimeout(() => setFlash(p => ({ ...p, [stepId]: false })), 2000)
  }

  const handleClear = (stepId) => {
    deleteNote(stepId)
    setDrafts(p => { const n = { ...p }; delete n[stepId]; return n })
    setOpenNotes(p => ({ ...p, [stepId]: false }))
  }

  const getGlobalNum = (id) => SBS_DATA.findIndex(s => s.id === id) + 1

  return (
    <div>
      <div style={{ fontSize: 12, color: '#b3b3b3', marginBottom: 10 }}>
        Exact click-by-click configuration steps for every action across all phases. Follow in order.
        {saving && <span style={{ color: '#666', marginLeft: 8 }}>saving…</span>}
      </div>

      {/* Phase filter pills */}
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 14 }}>
        {PHASES_LIST.map(f => {
          const active = filter === f.id
          return (
            <button key={f.id} onClick={() => setFilter(f.id)}
              style={{
                fontSize: 10, padding: '3px 9px', borderRadius: 10, cursor: 'pointer',
                border: `0.5px solid ${active ? (f.color ?? '#4fc3f7') : '#3a3a3a'}`,
                background: active ? (f.color ? f.color + '22' : '#0d2b3b') : '#1f1f1f',
                color: active ? (f.color ?? '#4fc3f7') : '#888',
                fontWeight: active ? 600 : 400,
              }}>
              {f.label}
            </button>
          )
        })}
      </div>

      {/* Cards grouped by phase */}
      {Object.entries(groups).map(([phaseId, group]) => (
        <div key={phaseId} style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: group.color, textTransform: 'uppercase', letterSpacing: 0.5, padding: '5px 0 6px' }}>
            {group.label}
          </div>

          {group.items.map(item => {
            const cardOpen  = !!openCards[item.id]
            const noteOpen  = !!openNotes[item.id]
            const noteExists = hasNote(item.id)
            const note      = getNote(item.id)
            const draftText = drafts[item.id] ?? (note?.text ?? '')
            const globalNum = getGlobalNum(item.id)

            return (
              <div key={item.id} style={{ border: '0.5px solid #3a3a3a', borderRadius: 8, marginBottom: 8, background: '#1f1f1f', overflow: 'hidden' }}>

                {/* Card header */}
                <div onClick={() => toggleCard(item.id)}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 12px', cursor: 'pointer', background: '#2a2a2a', userSelect: 'none' }}>
                  <div style={{ width: 22, height: 22, borderRadius: '50%', background: item.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 600, color: '#fff', flexShrink: 0, marginTop: 1 }}>
                    {globalNum}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 12, fontWeight: 500, color: '#fff' }}>{item.title}</span>
                      {noteExists && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f9a825', flexShrink: 0 }} title="Has notes" />}
                    </div>
                    <div style={{ fontSize: 11, color: '#666', marginTop: 3, lineHeight: 1.4 }}>🎯 {item.goal}</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 3, flexShrink: 0 }}>
                    <BadgeInline label={item.badge} />
                    <span style={{ fontSize: 10, color: '#666' }}>{item.effort}</span>
                    <span style={{ fontSize: 10, color: '#555', display: 'inline-block', transform: cardOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>▾</span>
                  </div>
                </div>

                {/* Card body */}
                {cardOpen && (
                  <div style={{ padding: '10px 12px 14px' }}>
                    <div style={{ fontSize: 11, fontWeight: 500, color: '#b3b3b3', textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 8 }}>
                      Configuration steps
                    </div>
                    <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {item.steps.map((step, i) => (
                        <li key={i} style={{ fontSize: 12, color: '#b3b3b3', lineHeight: 1.55, padding: '5px 8px', background: '#2a2a2a', borderRadius: 5, listStylePosition: 'outside' }}>
                          {step}
                        </li>
                      ))}
                    </ol>

                    {/* Note section */}
                    <div style={{ marginTop: 12, paddingTop: 10, borderTop: '0.5px solid #3a3a3a' }}>
                      <button onClick={(e) => toggleNote(item.id, e)}
                        style={{ fontSize: 11, padding: '3px 10px', borderRadius: 5, cursor: 'pointer', border: `0.5px solid ${noteExists ? '#f9a825' : '#3a3a3a'}`, background: noteExists ? '#2a2000' : 'none', color: noteExists ? '#f9a825' : '#888' }}>
                        {noteExists ? '📝 View / edit note' : '💬 Add note'}
                      </button>

                      {noteOpen && (
                        <div style={{ marginTop: 8 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#555', marginBottom: 5 }}>
                            <span>📌 Problem log / notes for this step</span>
                            {note?.savedAt && <span>Last saved: {note.savedAt}</span>}
                          </div>
                          <textarea
                            value={draftText}
                            onChange={e => setDrafts(p => ({ ...p, [item.id]: e.target.value }))}
                            placeholder={'Record problem & solution here...\n\ne.g. Got portal error → used PowerShell instead\n     Resolved 2026-04-19'}
                            style={{ width: '100%', minHeight: 90, background: '#1a1a1a', border: '0.5px solid #3a3a3a', borderRadius: 5, padding: '8px 10px', fontSize: 12, color: '#b3b3b3', fontFamily: 'inherit', resize: 'vertical', outline: 'none', lineHeight: 1.55, boxSizing: 'border-box' }}
                          />
                          <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end', alignItems: 'center', marginTop: 6 }}>
                            {flashSaved[item.id] && <span style={{ fontSize: 10, color: '#66bb6a' }}>✓ Saved to Firebase</span>}
                            {noteExists && (
                              <button onClick={() => handleClear(item.id)}
                                style={{ fontSize: 11, padding: '3px 10px', borderRadius: 5, border: '0.5px solid #3a3a3a', background: 'none', color: '#666', cursor: 'pointer' }}>
                                Clear
                              </button>
                            )}
                            <button onClick={() => handleSave(item.id)}
                              style={{ fontSize: 11, padding: '4px 12px', borderRadius: 5, border: 'none', background: '#185fa5', color: '#fff', cursor: 'pointer', fontWeight: 500 }}>
                              Save note
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}
