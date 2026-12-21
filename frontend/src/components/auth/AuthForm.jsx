// The classic login / signup card. mode = "login" | "signup".
import { useState } from 'react'
import { motion } from 'motion/react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../common/Button'
import { Icon } from '../common/Icon'
import { inputCls } from '../common/inputStyles'
import { Logo } from '../common/Logo'
import { ROUTES } from '../../constants/app.constants'
import { useAuth } from '../../hooks/useAuth'
import { Background, Item, Stagger } from '../motion/Motion'
import GoogleButton from './GoogleButton'

const Field = ({ label, children }) => (
  <label className="block"><span className="mb-1.5 block text-xs font-medium text-muted">{label}</span>{children}</label>
)

export default function AuthForm({ mode }) {
  const isLogin = mode === 'login'
  const { user, login, signup } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const returnTo = location.state?.from || ROUTES.dashboard
  const [form, setForm] = useState({ fullname: '', username: '', email: '', identifier: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  if (user) return <Navigate to={returnTo} replace />

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      if (isLogin) await login({ identifier: form.identifier, password: form.password })
      else await signup({ fullname: form.fullname, username: form.username, email: form.email, password: form.password })
      navigate(returnTo, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="isolate grid min-h-full place-items-center bg-bg px-4 py-10">
      <Background />
      <Stagger key={mode} inView={false} className="w-full max-w-sm">
        <Item>
        <Link to={ROUTES.home} className="mb-7 flex justify-center"><Logo size={38} className="text-xl" /></Link>
        </Item>
        <Item>
        <div className="rounded-xl border border-line bg-panel p-5 ">
          <h1 className="text-xl font-semibold">{isLogin ? 'Sign in' : 'Create account'}</h1>
          <p className="mt-1 text-sm text-muted">{isLogin ? 'Open your collections and history' : 'Free and open source'}</p>

          <GoogleButton />
          <div className="my-5 flex items-center gap-3 text-xs text-muted"><i className="h-px flex-1 bg-line" /> or <i className="h-px flex-1 bg-line" /></div>

          <form onSubmit={submit} className="space-y-3.5">
            {!isLogin && (
              <>
                <Field label="Full name"><input required value={form.fullname} onChange={set('fullname')} className={inputCls} placeholder="Ada Lovelace" /></Field>
                <Field label="Username"><input required value={form.username} onChange={set('username')} className={inputCls} placeholder="ada" autoComplete="username" /></Field>
                <Field label="Email"><input required type="email" value={form.email} onChange={set('email')} className={inputCls} placeholder="you@example.com" autoComplete="email" /></Field>
              </>
            )}
            {isLogin && <Field label="Username or email"><input required value={form.identifier} onChange={set('identifier')} className={inputCls} autoComplete="username" /></Field>}
            <Field label="Password">
              <input required type="password" minLength={isLogin ? 1 : 6} value={form.password} onChange={set('password')} className={inputCls} autoComplete={isLogin ? 'current-password' : 'new-password'} />
            </Field>
            {error && (
              <motion.div role="alert" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                <Icon name="x" className="mt-0.5 w-4 h-4 shrink-0" />{error}
              </motion.div>
            )}
            <Button variant="primary" type="submit" loading={busy} className="btn-fx w-full !py-2">{isLogin ? 'Sign in' : 'Create account'}</Button>
          </form>
        </div>
        </Item>
        <Item>
        <p className="mt-5 text-center text-sm text-muted">
          {isLogin
            ? <>New to Endpointr? <Link to={ROUTES.signup} className="text-ink underline underline-offset-4">Create an account</Link></>
            : <>Already have an account? <Link to={ROUTES.login} className="text-ink underline underline-offset-4">Sign in</Link></>}
        </p>
        <p className="mt-6 text-center text-xs text-muted">Free, open source and MIT licensed.</p>
        </Item>
      </Stagger>
    </div>
  )
}
