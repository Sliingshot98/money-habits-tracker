import { useState } from 'react'
import { auth } from '../lib/firebase.js'
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
} from 'firebase/auth'
import { useAuthState } from 'react-firebase-hooks/auth'

export default function AuthGate({ children }) {
    const [user, loading] = useAuthState(auth)
    const [form, setForm] = useState({ email: '', password: '' })
    const [busy, setBusy] = useState(false)
    const [err, setErr] = useState('')

    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

    async function doSignIn() {
        try {
            setBusy(true); setErr('')
            await signInWithEmailAndPassword(auth, form.email, form.password)
        } catch (e) {
            setErr(humanizeError(e))
        } finally {
            setBusy(false)
        }
    }

    async function doCreate() {
        try {
            setBusy(true); setErr('')
            await createUserWithEmailAndPassword(auth, form.email, form.password)
        } catch (e) {
            setErr(humanizeError(e))
        } finally {
            setBusy(false)
        }
    }

    function onKeyDown(e) {
        if (e.key === 'Enter') doSignIn()
    }

    if (loading) return <div className="card">Loading…</div>

    if (!user) {
        return (
            <div className="card">
                <h2 className="h">Sign in</h2>

                <div className="row">
                    <label htmlFor="email">Email</label>
                    <input id="email" value={form.email} onChange={set('email')} onKeyDown={onKeyDown} placeholder="you@example.com" />
                </div>

                <div className="row">
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={form.password}
                        onChange={set('password')}
                        onKeyDown={onKeyDown}
                        placeholder="min 6 characters"
                    />
                </div>

                {err && (
                    <div className="row" style={{ color: '#f87171' }}>
                        {err}
                    </div>
                )}

                <div className="row" style={{ gap: 8 }}>
                    <button disabled={busy} onClick={doSignIn}>
                        {busy ? 'Signing in…' : 'Sign in'}
                    </button>
                    <button disabled={busy} onClick={doCreate}>
                        {busy ? 'Creating…' : 'Create account'}
                    </button>
                </div>

                <div className="small" style={{ marginTop: 8 }}>
                    New here? Enter an email & password, then click <strong>Create account</strong>.
                </div>
            </div>
        )
    }

    return (
        <div>
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
                <div className="badge">Signed in as {user.email}</div>
                <button onClick={() => signOut(auth)}>Sign out</button>
            </div>
            {children}
        </div>
    )
}

/** Turn Firebase error codes into friendly messages */
function humanizeError(e) {
    const code = (e?.code || '').replace('auth/', '')
    switch (code) {
        case 'invalid-email': return 'Please enter a valid email address.'
        case 'missing-password': return 'Please enter your password.'
        case 'weak-password': return 'Password must be at least 6 characters.'
        case 'user-not-found': return 'No account found. Try “Create account”.'
        case 'wrong-password': return 'Incorrect password.'
        case 'email-already-in-use': return 'That email is already registered. Try signing in.'
        case 'operation-not-allowed': return 'Email/Password sign-in is disabled in this project.'
        case 'network-request-failed': return 'Network error. Check your connection and try again.'
        case 'domain-not-allowed': return 'This domain is not authorized for sign-in.'
        default: return e?.message || 'Something went wrong. Please try again.'
    }
}
