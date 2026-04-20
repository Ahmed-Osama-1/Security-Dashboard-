import { useState, useEffect, useCallback } from 'react'
import { doc, onSnapshot, setDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { PHASES, PHASE_META, BASE_SCORE, TOTAL_STEPS } from '../data/phases'

export function useProgress(user) {
  const [completed, setCompleted] = useState({})
  const [syncing, setSyncing]     = useState(false)

  // ── Real-time listener ───────────────────────────────────────────────────
  useEffect(() => {
    if (!user) { setCompleted({}); return }
    const ref = doc(db, 'users', user.uid, 'data', 'progress')
    const unsub = onSnapshot(ref, (snap) => {
      setCompleted(snap.exists() ? (snap.data().completed ?? {}) : {})
    })
    return unsub
  }, [user])

  // ── Persist to Firestore ─────────────────────────────────────────────────
  const persist = useCallback(async (next, uid) => {
    if (!uid) return
    setSyncing(true)
    try {
      await setDoc(
        doc(db, 'users', uid, 'data', 'progress'),
        { completed: next, updatedAt: new Date().toISOString() },
        { merge: true }
      )
    } finally {
      setSyncing(false)
    }
  }, [])

  const toggleStep = useCallback((stepId) => {
    setCompleted(prev => {
      const next = { ...prev }
      next[stepId] ? delete next[stepId] : (next[stepId] = true)
      persist(next, user?.uid)
      return next
    })
  }, [user, persist])

  const resetAll = useCallback(() => {
    setCompleted({})
    persist({}, user?.uid)
  }, [user, persist])

  // ── Computed stats ───────────────────────────────────────────────────────
  const totalDone  = Object.keys(completed).length
  const overallPct = Math.round((totalDone / TOTAL_STEPS) * 100)

  const estimatedScore = Math.min(
    PHASES.reduce((score, phase) => {
      const done  = phase.steps.filter(s => completed[s.id]).length
      const meta  = PHASE_META[phase.id]
      return score + Math.round((done / meta.total) * meta.score)
    }, BASE_SCORE),
    80
  )

  const phaseStats = Object.fromEntries(
    PHASES.map(phase => {
      const done  = phase.steps.filter(s => completed[s.id]).length
      const total = phase.steps.length
      return [phase.id, { done, total, pct: Math.round((done / total) * 100) }]
    })
  )

  return {
    completed, toggleStep, resetAll,
    syncing, totalDone, overallPct, estimatedScore, phaseStats,
  }
}
