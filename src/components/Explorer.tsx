import { ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useApp } from '../app-context'
import { instruments, levels } from '../data'
import type { LevelId } from '../types'
import { cn, plural } from '../utils'
import { CoachCard } from './CoachCard'
import { EmptyState } from './ui'

type SortKey = 'recommended' | 'rating' | 'price-asc' | 'price-desc' | 'experience'

export function Explorer({ query }: { query: URLSearchParams }) {
  const { coaches, navigate } = useApp()
  const inputRef = useRef<HTMLInputElement>(null)

  const [search, setSearch] = useState(query.get('q') ?? '')
  const [instrument, setInstrument] = useState(query.get('instrument') ?? '')
  const [city, setCity] = useState(query.get('city') ?? '')
  const [mode, setMode] = useState(query.get('mode') ?? '')
  const [level, setLevel] = useState<LevelId | ''>((query.get('level') as LevelId) ?? '')
  const [sort, setSort] = useState<SortKey>('recommended')

  useEffect(() => {
    if (query.get('focus') === '1' || query.get('q')) inputRef.current?.focus()
  }, [query])

  const results = useMemo(() => {
    const term = search.trim().toLowerCase()
    const cityTerm = city.trim().toLowerCase()
    const filtered = coaches.filter((coach) => {
      if (term) {
        const haystack = [coach.name, coach.headline, coach.city, ...coach.instruments, ...coach.genres]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(term)) return false
      }
      if (cityTerm && !coach.city.toLowerCase().includes(cityTerm)) return false
      if (instrument && !coach.instruments.includes(instrument)) return false
      if (mode === 'online' && !coach.online) return false
      if (mode === 'in-person' && !coach.inPerson) return false
      if (level && !coach.levels.includes(level)) return false
      return true
    })

    return [...filtered].sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating || b.reviews - a.reviews
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'experience') return b.experience - a.experience
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || b.rating - a.rating
    })
  }, [coaches, search, city, instrument, mode, level, sort])

  const activeFilters = [
    instrument && { label: instrument, clear: () => setInstrument('') },
    city.trim() && { label: city.trim(), clear: () => setCity('') },
    mode && { label: mode === 'online' ? 'Online' : 'In person', clear: () => setMode('') },
    level && { label: levels.find((item) => item.id === level)?.name ?? '', clear: () => setLevel('') },
  ].filter(Boolean) as Array<{ label: string; clear: () => void }>

  const clearAll = () => {
    setSearch('')
    setInstrument('')
    setCity('')
    setMode('')
    setLevel('')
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
            <span>Find a coach</span>
          </div>
          <h1>Find a coach who gets you.</h1>
          <p>Browse verified mentors by instrument, level, city and the way you want to learn.</p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="explorer-toolbar">
            <label className="filter-search">
              <Search size={17} />
              <input
                ref={inputRef}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Name, style, instrument…"
                aria-label="Search coaches"
              />
              {search && (
                <button className="icon-clear" onClick={() => setSearch('')} aria-label="Clear search">
                  <X size={15} />
                </button>
              )}
            </label>
            <select className="filter-select" value={instrument} onChange={(event) => setInstrument(event.target.value)} aria-label="Instrument">
              <option value="">All instruments</option>
              {instruments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <select className="filter-select" value={mode} onChange={(event) => setMode(event.target.value)} aria-label="Lesson mode">
              <option value="">Any format</option>
              <option value="online">Online</option>
              <option value="in-person">In person</option>
            </select>
            <select className="filter-select" value={sort} onChange={(event) => setSort(event.target.value as SortKey)} aria-label="Sort results">
              <option value="recommended">Recommended</option>
              <option value="rating">Highest rated</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="experience">Most experienced</option>
            </select>
          </div>

          <div className="chip-row">
            <button className={cn('chip', !level && 'is-active')} onClick={() => setLevel('')}>
              All levels
            </button>
            {levels.map((item) => (
              <button
                key={item.id}
                className={cn('chip', level === item.id && 'is-active')}
                onClick={() => setLevel(level === item.id ? '' : item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>

          {activeFilters.length > 0 && (
            <div className="chip-row active-filters">
              <SlidersHorizontal size={14} color="var(--muted)" />
              {activeFilters.map((filter) => (
                <button key={filter.label} className="chip is-active" onClick={filter.clear}>
                  {filter.label}
                  <X size={13} />
                </button>
              ))}
              <button className="chip clear-chip" onClick={clearAll}>
                Clear all
              </button>
            </div>
          )}

          <p className="result-line">
            <strong>{plural(results.length, 'coach')}</strong> available
            {level ? ` for ${levels.find((item) => item.id === level)?.name.toLowerCase()}s` : ''}
          </p>

          {results.length ? (
            <div className="coach-grid">
              {results.map((coach) => (
                <CoachCard key={coach.id} coach={coach} onOpen={() => navigate(`/coach/${coach.id}`)} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No coaches match just yet"
              description="Try removing a filter or searching a different instrument or city."
              action={
                <button className="btn btn-violet" onClick={clearAll}>
                  Clear filters
                  <ArrowRight size={16} />
                </button>
              }
            />
          )}
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band compact">
            <div>
              <span className="eyebrow eyebrow-light">Are you a coach?</span>
              <h2>Your next student is looking for you.</h2>
              <p>List your profile for free and start taking bookings this week.</p>
            </div>
            <button className="btn btn-amber" onClick={() => navigate('/onboard')}>
              List yourself
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
