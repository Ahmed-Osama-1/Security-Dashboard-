import { useState } from 'react'
import { useAuth }     from './hooks/useAuth'
import { useProgress } from './hooks/useProgress'
import { useNotes }    from './hooks/useNotes'

import Login         from './components/Login'
import Header        from './components/Header'
import ProgressStrip from './components/ProgressStrip'
import ViewTabs      from './components/ViewTabs'
import PhasesView    from './components/views/PhasesView'
import ConceptsView  from './components/views/ConceptsView'
import StepByStep    from './components/views/StepByStep'
import PendingView   from './components/views/PendingView'
import Legend        from './components/views/Legend'

export default function App() {
  const authHook     = useAuth()
  const { user }     = authHook
  const progressHook = useProgress(user)
  const notesHook    = useNotes(user)

  const [view, setView] = useState('phases')

  const {
    completed, toggleStep, resetAll,
    syncing, totalDone, overallPct, estimatedScore, phaseStats,
  } = progressHook

  // ── Loading state (Firebase checking auth) ───────────────────────────────
  if (user === undefined) {
    return (
      <div style={{ minHeight: '100vh', background: '#121212', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: 13, color: '#555' }}>Loading…</div>
      </div>
    )
  }

  // ── Not logged in — show login screen ────────────────────────────────────
  if (user === null) {
    return <Login authHook={authHook} />
  }

  // ── Logged in — show dashboard ───────────────────────────────────────────
  return (
    <div style={{ minHeight: '100vh', background: '#121212', display: 'flex', flexDirection: 'column' }}>

      <Header
        user={user}
        totalDone={totalDone}
        estimatedScore={estimatedScore}
        syncing={syncing || notesHook.saving}
        onLogout={authHook.logout}
      />

      <ProgressStrip pct={overallPct} />

      <ViewTabs
        active={view}
        onChange={setView}
        onReset={() => { if (window.confirm('Reset all progress?')) resetAll() }}
      />

      <div style={{ flex: 1, padding: '12px 18px 24px', overflowY: 'auto' }}>
        {view === 'phases'     && <PhasesView    completed={completed} onToggle={toggleStep} phaseStats={phaseStats} />}
        {view === 'concepts'   && <ConceptsView  />}
        {view === 'stepbystep' && <StepByStep    notesHook={notesHook} />}
        {view === 'pending'    && <PendingView   completed={completed} onToggle={toggleStep} />}
      </div>

      <Legend />
    </div>
  )
}
