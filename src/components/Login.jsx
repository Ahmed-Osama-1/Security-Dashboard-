import { useState } from 'react'

export default function Login({ authHook }) {
  const { loading, error, clearError, login, register, resetPassword } = authHook
  const [mode, setMode]         = useState('login')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm]   = useState('')
  const [okMsg, setOkMsg]       = useState('')
  const [pwErr, setPwErr]       = useState('')

  const switchMode = (m) => { setMode(m); clearError(); setOkMsg(''); setPwErr('') }

  const handleSubmit = async (e) => {
    e.preventDefault()
    clearError(); setOkMsg(''); setPwErr('')

    if (mode === 'login') {
      await login(email, password)

    } else if (mode === 'register') {
      if (password.length < 8) { setPwErr('Password must be at least 8 characters.'); return }
      if (password !== confirm) { setPwErr('Passwords do not match.'); return }
      await register(email, password)

    } else if (mode === 'reset') {
      const ok = await resetPassword(email)
      if (ok) setOkMsg('Reset email sent — check your inbox.')
    }
  }

  const cfg = {
    login:    { title: 'Sign in',         sub: 'Notes sync across all your devices', btn: 'Sign in'        },
    register: { title: 'Create account',  sub: 'Progress & notes saved to Firebase', btn: 'Create account' },
    reset:    { title: 'Reset password',  sub: 'Enter your email for a reset link',  btn: 'Send reset email'},
  }[mode]

  return (
    <div style={{ minHeight: '100vh', background: '#121212', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, fontFamily: 'var(--font)' }}>
      <div style={{ background: '#1f1f1f', border: '0.5px solid #3a3a3a', borderRadius: 12, padding: '28px 24px', width: '100%', maxWidth: 360 }}>

        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
          <span style={{ fontSize: 24 }}>🛡️</span>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>Eldib & Co</div>
            <div style={{ fontSize: 11, color: '#888' }}>Security Dashboard</div>
          </div>
        </div>

        <div style={{ fontSize: 17, fontWeight: 600, color: '#fff', marginBottom: 3 }}>{cfg.title}</div>
        <div style={{ fontSize: 11, color: '#888', marginBottom: 18 }}>{cfg.sub}</div>

        {/* Banners */}
        {(error || pwErr) && (
          <div style={{ background: '#3b0d0d', border: '0.5px solid #ef5350', borderRadius: 6, padding: '7px 10px', fontSize: 12, color: '#ef5350', marginBottom: 12 }}>
            {error || pwErr}
          </div>
        )}
        {okMsg && (
          <div style={{ background: '#1b5e20', border: '0.5px solid #66bb6a', borderRadius: 6, padding: '7px 10px', fontSize: 12, color: '#66bb6a', marginBottom: 12 }}>
            {okMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="you@eldib.com" />

          {mode !== 'reset' && (
            <Field label="Password" type="password" value={password} onChange={setPassword}
              placeholder={mode === 'register' ? 'Min 8 characters' : '••••••••'} />
          )}

          {mode === 'register' && (
            <Field label="Confirm password" type="password" value={confirm} onChange={setConfirm} placeholder="Repeat password" />
          )}

          <button type="submit" disabled={loading}
            style={{ width: '100%', background: '#185fa5', border: 'none', borderRadius: 6, padding: '10px', fontSize: 13, fontWeight: 600, color: '#fff', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1, marginTop: 4 }}>
            {loading ? 'Please wait…' : cfg.btn}
          </button>
        </form>

        {/* Links */}
        <div style={{ borderTop: '0.5px solid #3a3a3a', marginTop: 18, paddingTop: 14, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
          {mode === 'login' && (
            <>
              <LinkBtn onClick={() => switchMode('register')}>No account? Create one</LinkBtn>
              <LinkBtn onClick={() => switchMode('reset')} muted>Forgot password?</LinkBtn>
            </>
          )}
          {mode === 'register' && <LinkBtn onClick={() => switchMode('login')}>Already have an account? Sign in</LinkBtn>}
          {mode === 'reset'    && <LinkBtn onClick={() => switchMode('login')}>← Back to sign in</LinkBtn>}
        </div>
      </div>
    </div>
  )
}

function Field({ label, type, value, onChange, placeholder }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{ display: 'block', fontSize: 11, color: '#b3b3b3', fontWeight: 500, marginBottom: 4 }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        required
        style={{ width: '100%', background: '#2a2a2a', border: '0.5px solid #3a3a3a', borderRadius: 6, padding: '9px 11px', fontSize: 13, color: '#fff', outline: 'none', boxSizing: 'border-box' }}
      />
    </div>
  )
}

function LinkBtn({ onClick, children, muted }) {
  return (
    <button onClick={onClick} style={{ background: 'none', border: 'none', color: muted ? '#555' : '#4fc3f7', fontSize: 12, cursor: 'pointer', padding: 0 }}>
      {children}
    </button>
  )
}
