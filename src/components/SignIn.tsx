import { ArrowRight, CalendarCheck, LayoutGrid, Sparkles, Star } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useApp } from '../app-context'
import type { Role } from '../types'
import { cn } from '../utils'

export function SignIn() {
  const { signIn, navigate, toast } = useApp()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<Role>('student')
  const [error, setError] = useState('')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim() || !email.trim()) {
      setError('Add your name and email to continue.')
      return
    }
    signIn({ name: name.trim(), email: email.trim(), role })
    toast(`Welcome, ${name.trim().split(' ')[0]}`)
    navigate(role === 'coach' ? '/onboard' : '/coaches')
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumbs">
            <button className="crumb-button" onClick={() => navigate('/')}>
              Home
            </button>
            <span>/</span>
            <span>Sign in</span>
          </div>
          <h1>Welcome to Soulgeet.</h1>
          <p>One local profile for booking lessons or sharing your skills as a coach.</p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container signin-layout">
          <div className="panel">
            <h3 className="panel-title">Sign in locally</h3>
            <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 24 }}>
              No password needed — this demo keeps your profile in this browser only.
            </p>
            <form onSubmit={submit}>
              <div className="field" style={{ marginBottom: 16 }}>
                <label htmlFor="si-name">Your name</label>
                <input id="si-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" />
              </div>
              <div className="field" style={{ marginBottom: 20 }}>
                <label htmlFor="si-email">Email address</label>
                <input id="si-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
              </div>
              <span className="booking-label">I am here to</span>
              <div className="role-grid">
                <button
                  type="button"
                  className={cn('role-card', role === 'student' && 'is-active')}
                  onClick={() => setRole('student')}
                >
                  <CalendarCheck size={20} />
                  <strong>Learn music</strong>
                  <span>Find and book a coach</span>
                </button>
                <button
                  type="button"
                  className={cn('role-card', role === 'coach' && 'is-active')}
                  onClick={() => setRole('coach')}
                >
                  <LayoutGrid size={20} />
                  <strong>Teach music</strong>
                  <span>List your profile</span>
                </button>
              </div>
              {error && <p className="form-error-message">{error}</p>}
              <button className="btn btn-violet btn-block" type="submit" style={{ marginTop: 22 }}>
                Continue
                <ArrowRight size={16} />
              </button>
            </form>
          </div>

          <div className="signin-side">
            <h2>Music fits around your life.</h2>
            <p>Book a lesson in minutes, keep everything in one place and come back whenever you are ready.</p>
            <div className="signin-points">
              <div><Sparkles size={17} /><span>Matched to your level</span></div>
              <div><CalendarCheck size={17} /><span>Real availability, instant booking</span></div>
              <div><Star size={17} /><span>Ratings from real students</span></div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
