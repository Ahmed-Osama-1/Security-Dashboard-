import { useState, useEffect, useCallback } from 'react'
import { doc, onSnapshot, setDoc } from 'firebase/firestore'
import { db } from '../firebase'

// notes shape: { "p0-0": { text: "...", savedAt: "..." }, ... }

export function useNotes(user) {
  const [notes, setNotes]   = useState({})
  const [saving, setSaving] = useState(false)

  // ── Real-time listener ───────────────────────────────────────────────────
  useEffect(() => {
    if (!user) { setNotes({}); return }
    const ref  = doc(db, 'users', user.uid, 'data', 'notes')
    const unsub = onSnapshot(ref, (snap) => {
      setNotes(snap.exists() ? (snap.data().notes ?? {}) : {})
    })
    return unsub
  }, [user])

  // ── Persist ──────────────────────────────────────────────────────────────
  const persist = useCallback(async (next, uid) => {
    if (!uid) return
    setSaving(true)
    try {
      await setDoc(
        doc(db, 'users', uid, 'data', 'notes'),
        { notes: next, updatedAt: new Date().toISOString() },
        { merge: true }
      )
    } finally {
      setSaving(false)
    }
  }, [])

  // ── Save a single note ───────────────────────────────────────────────────
  const saveNote = useCallback((stepId, text) => {
    const now = new Date()
    const savedAt = now.toLocaleDateString('en-GB') + ' ' +
                    now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    setNotes(prev => {
      const next = { ...prev }
      if (text.trim() === '') {
        delete next[stepId]
      } else {
        next[stepId] = { text, savedAt }
      }
      persist(next, user?.uid)
      return next
    })
  }, [user, persist])

  const deleteNote = useCallback((stepId) => {
    setNotes(prev => {
      const next = { ...prev }
      delete next[stepId]
      persist(next, user?.uid)
      return next
    })
  }, [user, persist])

  const getNote    = (stepId) => notes[stepId] ?? null
  const hasNote    = (stepId) => !!notes[stepId]

  return { notes, saveNote, deleteNote, getNote, hasNote, saving }
}
