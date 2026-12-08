import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Compass,
  Guitar,
  MapPin,
  Mic2,
  Music2,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  Waves,
} from 'lucide-react'
import { useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import { useApp } from '../app-context'
import { instruments, levels } from '../data'
import type { LevelId } from '../types'
import { formatDate, formatMoney, plural } from '../utils'
import { CoachCard } from './CoachCard'

const levelIcons = [Music2, Waves, Guitar, SlidersHorizontal, Mic2, Compass]

export function Home() {
  const { coaches, workshops, navigate } = useApp()
  const [name, setName] = useState('')
  const [instrument, setInstrument] = useState('')
  const [city, setCity] = useState('')

  const search = (event?: FormEvent) => {
    event?.preventDefault()
    const params = new URLSearchParams()
    if (name.trim()) params.set('q', name.trim())
    if (instrument) params.set('instrument', instrument)
    if (city.trim()) params.set('city', city.trim())
    const query = params.toString()
    navigate(`/coaches${query ? `?${query}` : ''}`)
  }

  const openLevel = (id: LevelId | 'all') => {
    navigate(id === 'all' ? '/coaches' : `/coaches?level=${id}`)
  }

  const featured = coaches.filter((coach) => coach.featured).slice(0, 6)
  const studioCount = 4

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-grid">
            <div>
              <span className="hero-badge">
                <span className="pulse-dot" />
                Learn online or in person — this week's spots are open
              </span>
              <h1 className="hero-title">
                The right coach for <em>where you are.</em>
              </h1>
              <p className="hero-sub">
                <strong>{coaches.length} verified music mentors</strong> and {studioCount} studios with
                real student ratings. Piano, guitar, voice, production — online or in person.
              </p>
              <div className="hero-actions">
                <button className="btn btn-amber" onClick={() => navigate('/coaches')}>
                  Find your coach
                  <ArrowRight size={17} />
                </button>
                <button className="btn btn-ghost-light" onClick={() => navigate('/onboard')}>
                  I teach music
                  <ArrowUpRight size={16} />
                </button>
              </div>
              <div className="hero-stats">
                <div className="hero-stat">
                  <strong>{coaches.length}+</strong>
                  <span>Verified coaches</span>
                </div>
                <div className="hero-stat">
                  <strong>4.9</strong>
                  <span>Average rating</span>
                </div>
                <div className="hero-stat">
                  <strong>12+</strong>
                  <span>Instruments</span>
                </div>
                <div className="hero-stat">
                  <strong>40+</strong>
                  <span>Cities worldwide</span>
                </div>
              </div>
            </div>

            <div className="hero-art" aria-hidden="true">
              <div className="dial">
                <div className="dial-ring r1" />
                <div className="dial-ring r2" />
                <div className="dial-ring r3" />
                <div className="dial-dot" />
                <div className="dial-core">
                  <div className="dial-wave">
                    {[18, 36, 62, 82, 56, 30, 20, 44, 66, 40, 22].map((height, index) => (
                      <i
                        key={index}
                        style={{ height, animationDelay: `${index * 0.09}s` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="dial-card top">
                  <span className="avatar avatar-sm" style={{ '--accent': '#ef8ba6' } as CSSProperties}>
                    CT
                  </span>
                  <div>
                    <strong>Camila T.</strong>
                    <span>Voice · booked today</span>
                  </div>
                </div>
                <div className="dial-card bottom">
                  <Star size={15} fill="#f4b95b" color="#f4b95b" />
                  <div>
                    <strong>4.9 / 5</strong>
                    <span>from 890+ reviews</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container search-wrap">
        <form className="search-panel" onSubmit={search}>
          <label className="search-field">
            <Search size={18} />
            <input
              id="hero-search"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Search by name or style"
              aria-label="Search coaches by name or style"
            />
            <span className="kbd">Ctrl K</span>
          </label>
          <label className="search-field">
            <Music2 size={17} />
            <select value={instrument} onChange={(event) => setInstrument(event.target.value)} aria-label="Instrument">
              <option value="">Any instrument</option>
              {instruments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="search-field">
            <MapPin size={17} />
            <input
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="Any city"
              aria-label="City"
            />
          </label>
          <button className="btn btn-violet" type="submit">
            Search
            <ArrowRight size={16} />
          </button>
        </form>
      </div>

      <section className="section section-tight">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Start here</span>
              <h2 className="section-title">Where are you at?</h2>
              <p className="section-sub">Tap your level. We will show coaches who teach exactly there.</p>
            </div>
          </div>
          <div className="level-grid">
            {levels.map((level, index) => {
              const Icon = levelIcons[index]
              const count = coaches.filter((coach) => coach.levels.includes(level.id)).length
              return (
                <button
                  key={level.id}
                  className="level-tile"
                  onClick={() => openLevel(level.id)}
                >
                  <span className="level-icon">
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                  <span className="level-name">{level.name}</span>
                  <span className="level-range">{level.range}</span>
                  <span className="level-desc">{level.description}</span>
                  <span className="level-count">
                    {plural(count, 'coach')}
                  </span>
                </button>
              )
            })}
            <button className="level-tile" onClick={() => openLevel('all')}>
              <span className="level-icon is-all">
                <Compass size={19} strokeWidth={1.8} />
              </span>
              <span className="level-name">Explore all</span>
              <span className="level-range">Any level</span>
              <span className="level-desc">Not sure? See everyone first.</span>
              <span className="level-count">{plural(coaches.length, 'coach')}</span>
            </button>
          </div>
        </div>
      </section>

      <section className="section section-tight" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Handpicked for you</span>
              <h2 className="section-title">Coaches students <em>love</em></h2>
              <p className="section-sub">
                Real ratings, clear pricing and a first lesson that fits your schedule.
              </p>
            </div>
            <button className="link-arrow" onClick={() => navigate('/coaches')}>
              See all coaches
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="coach-grid">
            {featured.map((coach) => (
              <CoachCard key={coach.id} coach={coach} onOpen={() => navigate(`/coach/${coach.id}`)} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight" id="how">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Simple by design</span>
              <h2 className="section-title">How Soulgeet works</h2>
              <p className="section-sub">Three steps between you and your next lesson.</p>
            </div>
          </div>
          <div className="steps-grid">
            {[
              {
                icon: Compass,
                title: 'Tell us your level',
                text: 'Pick where you are and what you want to play. We narrow the field for you.',
                step: '01',
              },
              {
                icon: CalendarDays,
                title: 'Pick a time that fits',
                text: 'See real availability, compare prices and book a lesson in under a minute.',
                step: '02',
              },
              {
                icon: Sparkles,
                title: 'Make music',
                text: 'Show up, play, repeat. Track your lessons and keep your coach close.',
                step: '03',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div className="step-card" key={item.step}>
                  <span className="step-num-big">{item.step}</span>
                  <span className="level-icon">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Learn together</span>
              <h2 className="section-title">Upcoming workshops</h2>
              <p className="section-sub">Small group sessions with great teachers. Come as you are.</p>
            </div>
            <button className="link-arrow" onClick={() => navigate('/workshops')}>
              View all workshops
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="workshop-grid">
            {workshops.slice(0, 3).map((workshop) => (
              <article className="workshop-card" key={workshop.id} style={{ '--accent': workshop.accent } as CSSProperties}>
                <span className="workshop-date">
                  <CalendarDays size={13} />
                  {formatDate(workshop.date, { weekday: 'short', day: 'numeric', month: 'short' })} ·{' '}
                  {workshop.time}
                </span>
                <h3 className="workshop-title">{workshop.title}</h3>
                <p className="workshop-desc">{workshop.description}</p>
                <div className="workshop-foot">
                  <span>
                    with <strong>{workshop.host}</strong>
                  </span>
                  <span>
                    <strong>{formatMoney(workshop.price, workshop.currency)}</strong> ·{' '}
                    {workshop.seatsLeft} seats left
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="cta-band">
            <div>
              <span className="eyebrow eyebrow-light">For music teachers</span>
              <h2>Teach on your terms. We will find your students.</h2>
              <p>
                Create a profile, set your rates and choose your hours. It takes about five minutes
                to list yourself.
              </p>
            </div>
            <div className="cta-actions">
              <button className="btn btn-amber" onClick={() => navigate('/onboard')}>
                List yourself
                <ArrowRight size={16} />
              </button>
              <button className="btn btn-ghost-light" onClick={() => navigate('/#how')}>
                See how it works
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
