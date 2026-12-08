import { ArrowRight, Check, Sparkles } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useApp } from '../app-context'
import { accents, generateAvailability, genres, instruments, levels } from '../data'
import type { LevelId } from '../types'
import { cn, makeId } from '../utils'
import { Avatar } from './ui'

interface FormState {
  name: string
  headline: string
  email: string
  city: string
  country: string
  experience: string
  price: string
  currency: string
  languages: string
  bio: string
  instruments: string[]
  genres: string[]
  levels: LevelId[]
  online: boolean
  inPerson: boolean
}

const initial: FormState = {
  name: '',
  headline: '',
  email: '',
  city: '',
  country: '',
  experience: '',
  price: '',
  currency: '$',
  languages: 'English',
  bio: '',
  instruments: [],
  genres: [],
  levels: [],
  online: true,
  inPerson: false,
}

export function Onboard() {
  const { addCoach, navigate, toast } = useApp()
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: '' }))
  }

  const toggleValue = <T extends string>(list: T[], value: T): T[] =>
    list.includes(value) ? list.filter((item) => item !== value) : [...list, value]

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!form.name.trim()) nextErrors.name = 'Add your name'
    if (!form.headline.trim()) nextErrors.headline = 'Tell students what you teach'
    if (!form.email.trim()) nextErrors.email = 'Add a contact email'
    if (!form.city.trim()) nextErrors.city = 'Add your city'
    if (!form.instruments.length) nextErrors.instruments = 'Pick at least one instrument'
    if (!form.levels.length) nextErrors.levels = 'Pick at least one level'
    if (!form.bio.trim()) nextErrors.bio = 'Write a short introduction'
    if (!form.price || Number(form.price) <= 0) nextErrors.price = 'Set your lesson price'
    if (!form.online && !form.inPerson) nextErrors.online = 'Choose at least one lesson format'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      document.querySelector('.field.has-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    const id = makeId('coach')
    const accent = accents[Math.floor(Math.random() * accents.length)]
    addCoach({
      id,
      name: form.name.trim(),
      headline: form.headline.trim(),
      city: form.city.trim(),
      country: form.country.trim() || '—',
      online: form.online,
      inPerson: form.inPerson,
      instruments: form.instruments,
      genres: form.genres,
      levels: form.levels,
      experience: Number(form.experience) || 1,
      rating: 5,
      reviews: 0,
      students: 0,
      price: Number(form.price),
      currency: form.currency,
      languages: form.languages
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      bio: form.bio.trim(),
      accent,
      initials: form.name
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase(),
      availability: generateAvailability(id),
      verified: false,
      createdAt: new Date().toISOString(),
    })
    toast('Your coach profile is live')
    navigate(`/coach/${id}`)
  }

  const initials = form.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'MD'

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumbs">
            <button className="crumb-button" onClick={() => navigate('/')}>
              Home
            </button>
            <span>/</span>
            <span>List yourself</span>
          </div>
          <h1>Teach on Soulgeet.</h1>
          <p>Set up your profile in a few minutes. You control your rates, your schedule and your students.</p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container form-card">
          <form onSubmit={submit}>
            <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
              <div className="form-section">
                <div className="form-section-head">
                  <span className="step-num">1</span>
                  <div>
                    <h3>The basics</h3>
                    <p>How students will find and recognise you.</p>
                  </div>
                </div>
                <div className="form-grid">
                  <div className={cn('field', errors.name && 'has-error')}>
                    <label htmlFor="on-name">Full name</label>
                    <input id="on-name" value={form.name} onChange={(event) => set('name', event.target.value)} placeholder="e.g. Ananya Rao" />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                  </div>
                  <div className={cn('field', errors.headline && 'has-error')}>
                    <label htmlFor="on-headline">One-line headline</label>
                    <input id="on-headline" value={form.headline} onChange={(event) => set('headline', event.target.value)} placeholder="e.g. Piano & jazz vocals" />
                    {errors.headline && <span className="field-error">{errors.headline}</span>}
                  </div>
                  <div className={cn('field', errors.email && 'has-error')}>
                    <label htmlFor="on-email">Contact email</label>
                    <input id="on-email" type="email" value={form.email} onChange={(event) => set('email', event.target.value)} placeholder="you@example.com" />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="on-languages">Languages you speak</label>
                    <input id="on-languages" value={form.languages} onChange={(event) => set('languages', event.target.value)} placeholder="English, Hindi" />
                  </div>
                  <div className={cn('field', errors.city && 'has-error')}>
                    <label htmlFor="on-cityname">City</label>
                    <input id="on-cityname" value={form.city} onChange={(event) => set('city', event.target.value)} placeholder="e.g. Bengaluru" />
                    {errors.city && <span className="field-error">{errors.city}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="on-country">Country</label>
                    <input id="on-country" value={form.country} onChange={(event) => set('country', event.target.value)} placeholder="e.g. India" />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <div className="form-section-head">
                  <span className="step-num">2</span>
                  <div>
                    <h3>What you teach</h3>
                    <p>Help students know if you are the right fit.</p>
                  </div>
                </div>
                <div className="form-grid">
                  <div className={cn('field full', errors.instruments && 'has-error')}>
                    <label>Instruments & skills</label>
                    <div className="choice-grid">
                      {instruments.map((item) => (
                        <button
                          type="button"
                          key={item}
                          className={cn('choice', form.instruments.includes(item) && 'is-active')}
                          onClick={() => set('instruments', toggleValue(form.instruments, item))}
                        >
                          {form.instruments.includes(item) && <Check size={13} />}
                          {item}
                        </button>
                      ))}
                    </div>
                    {errors.instruments && <span className="field-error">{errors.instruments}</span>}
                  </div>
                  <div className="field full">
                    <label>Styles & genres <span className="hint">(optional)</span></label>
                    <div className="choice-grid">
                      {genres.map((item) => (
                        <button
                          type="button"
                          key={item}
                          className={cn('choice', form.genres.includes(item) && 'is-active')}
                          onClick={() => set('genres', toggleValue(form.genres, item))}
                        >
                          {form.genres.includes(item) && <Check size={13} />}
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className={cn('field full', errors.levels && 'has-error')}>
                    <label>Levels you teach</label>
                    <div className="choice-grid">
                      {levels.map((item) => (
                        <button
                          type="button"
                          key={item.id}
                          className={cn('choice', form.levels.includes(item.id) && 'is-active')}
                          onClick={() => set('levels', toggleValue(form.levels, item.id))}
                        >
                          {form.levels.includes(item.id) && <Check size={13} />}
                          {item.name}
                        </button>
                      ))}
                    </div>
                    {errors.levels && <span className="field-error">{errors.levels}</span>}
                  </div>
                  <div className={cn('field full', errors.bio && 'has-error')}>
                    <label htmlFor="on-bio">About you</label>
                    <textarea
                      id="on-bio"
                      value={form.bio}
                      onChange={(event) => set('bio', event.target.value)}
                      placeholder="Tell students about your approach, experience and what a lesson feels like."
                    />
                    {errors.bio && <span className="field-error">{errors.bio}</span>}
                  </div>
                </div>
              </div>

              <div className="form-section">
                <div className="form-section-head">
                  <span className="step-num">3</span>
                  <div>
                    <h3>Your teaching setup</h3>
                    <p>Rates, format and experience.</p>
                  </div>
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="on-price">Price per 45 min</label>
                    <input
                      id="on-price"
                      type="number"
                      min="1"
                      value={form.price}
                      onChange={(event) => set('price', event.target.value)}
                      placeholder="40"
                    />
                    {errors.price && <span className="field-error">{errors.price}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="on-currency">Currency</label>
                    <select id="on-currency" value={form.currency} onChange={(event) => set('currency', event.target.value)}>
                      {['$', '€', '£', '₹', '¥'].map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="on-exp">Years of experience</label>
                    <input
                      id="on-exp"
                      type="number"
                      min="0"
                      value={form.experience}
                      onChange={(event) => set('experience', event.target.value)}
                      placeholder="5"
                    />
                  </div>
                  <div className="field">
                    <label>Lesson format</label>
                    {errors.online && <span className="field-error">{errors.online}</span>}
                    <div style={{ display: 'grid', gap: 8 }}>
                      <div className="toggle-row">
                        <div>
                          <strong>Online lessons</strong>
                          <span>Teach over video call</span>
                        </div>
                        <button
                          type="button"
                          className={cn('switch', form.online && 'is-on')}
                          onClick={() => set('online', !form.online)}
                          aria-label="Toggle online lessons"
                          aria-pressed={form.online}
                        />
                      </div>
                      <div className="toggle-row">
                        <div>
                          <strong>In-person lessons</strong>
                          <span>Meet students locally</span>
                        </div>
                        <button
                          type="button"
                          className={cn('switch', form.inPerson && 'is-on')}
                          onClick={() => set('inPerson', !form.inPerson)}
                          aria-label="Toggle in-person lessons"
                          aria-pressed={form.inPerson}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="preview-card">
                  <Avatar initials={initials} accent="#6d3fc0" size="md" />
                  <div style={{ flex: 1 }}>
                    <strong>{form.name.trim() || 'Your name'}</strong>
                    <p className="coach-headline">{form.headline.trim() || 'Your teaching headline'}</p>
                  </div>
                  <span className="tag tag-amber">
                    <Sparkles size={12} />
                    Profile preview
                  </span>
                </div>
              </div>

              <div className="form-footer">
                <span>Nothing is published to a server — everything stays in this browser.</span>
                <button className="btn btn-violet" type="submit">
                  Publish profile
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
