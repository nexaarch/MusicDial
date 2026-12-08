import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Clock3,
  Globe2,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Users,
  Video,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { useApp } from '../app-context'
import { levels } from '../data'
import { cn, formatDate, formatMoney, formatTime, relativeDate } from '../utils'
import { Avatar, CoachAvatar, EmptyState, Rating, VerifiedBadge } from './ui'

const durations = [
  { minutes: 30, factor: 0.75 },
  { minutes: 45, factor: 1 },
  { minutes: 60, factor: 1.35 },
]

const sampleReviews = [
  {
    name: 'Rhea M.',
    initials: 'RM',
    accent: '#8b5cf6',
    text: 'So patient and clear. I went from freezing up to playing a full song in six lessons.',
  },
  {
    name: 'Tomás L.',
    initials: 'TL',
    accent: '#5ec5a5',
    text: 'Every lesson has a purpose. The practice notes afterwards make all the difference.',
  },
]

export function Profile({ coachId }: { coachId: string | null }) {
  const { coaches, user, navigate, addBooking } = useApp()
  const coach = coaches.find((item) => item.id === coachId)

  const dates = useMemo(
    () => (coach ? Object.keys(coach.availability).sort().slice(0, 8) : []),
    [coach],
  )

  const [duration, setDuration] = useState(45)
  const [date, setDate] = useState<string>('')
  const [time, setTime] = useState<string>('')
  const [note, setNote] = useState('')
  const [studentName, setStudentName] = useState(user?.name ?? '')
  const [studentEmail, setStudentEmail] = useState(user?.email ?? '')
  const [error, setError] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  if (!coach) {
    return (
      <section className="section">
        <div className="container">
          <EmptyState
            title="Coach not found"
            description="This profile may have been removed. Browse the directory to find another great teacher."
            action={
              <button className="btn btn-violet" onClick={() => navigate('/coaches')}>
                Browse coaches
              </button>
            }
          />
        </div>
      </section>
    )
  }

  const selectedDuration = durations.find((item) => item.minutes === duration) ?? durations[1]
  const price = Math.round(coach.price * selectedDuration.factor)
  const times = date ? coach.availability[date] ?? [] : []

  const book = () => {
    if (!date || !time) {
      setError('Choose a date and time to continue.')
      return
    }
    if (!studentName.trim() || !studentEmail.trim()) {
      setError('Add your name and email so your coach can reach you.')
      return
    }
    setError('')
    addBooking({
      coach,
      date,
      time,
      duration,
      price,
      note,
      studentName: studentName.trim(),
      studentEmail: studentEmail.trim(),
    })
    setConfirmed(true)
  }

  const chooseDate = (value: string) => {
    setDate(value)
    setTime('')
    setError('')
  }

  const levelNames = levels
    .filter((item) => coach.levels.includes(item.id))
    .map((item) => item.name)
    .join(', ')

  return (
    <>
      <section className="page-hero profile-page-hero">
        <div className="container">
          <div className="crumbs">
            <button className="crumb-button" onClick={() => navigate('/')}>
              Home
            </button>
            <span>/</span>
            <button className="crumb-button" onClick={() => navigate('/coaches')}>
              Coaches
            </button>
            <span>/</span>
            <span>{coach.name}</span>
          </div>
          <button className="back-link" onClick={() => navigate('/coaches')}>
            <ArrowLeft size={15} />
            Back to coaches
          </button>
        </div>
      </section>

      <section className="section-tight">
        <div className="container profile-layout">
          <div>
            <div className="panel">
              <div className="profile-hero-card">
                <CoachAvatar coach={coach} size="lg" />
                <div style={{ flex: 1, minWidth: 220 }}>
                  <div className="coach-name-row">
                    <h2>{coach.name}</h2>
                    {coach.verified && <VerifiedBadge />}
                  </div>
                  <p className="coach-headline" style={{ fontSize: 15 }}>
                    {coach.headline}
                  </p>
                  <div className="profile-facts">
                    <span>
                      <MapPin size={14} />
                      {coach.city}, {coach.country}
                    </span>
                    <span>
                      <Video size={14} />
                      {coach.online ? 'Online lessons' : 'In-person lessons'}
                      {coach.inPerson ? ' · also in person' : ''}
                    </span>
                    <span>
                      <GraduationCap size={14} />
                      {coach.experience} years teaching
                    </span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <Rating rating={coach.rating} reviews={coach.reviews} />
                  <div style={{ color: 'var(--muted)', fontSize: 12, marginTop: 4 }}>
                    {coach.students.toLocaleString()} students taught
                  </div>
                </div>
              </div>
            </div>

            <div className="panel">
              <h3 className="panel-title">About {coach.name.split(' ')[0]}</h3>
              <p className="profile-bio">{coach.bio}</p>
              <div className="detail-grid" style={{ marginTop: 24 }}>
                <div className="detail-item">
                  <span>Instruments</span>
                  <strong>{coach.instruments.join(', ')}</strong>
                </div>
                <div className="detail-item">
                  <span>Styles & genres</span>
                  <strong>{coach.genres.join(', ')}</strong>
                </div>
                <div className="detail-item">
                  <span>Teaches</span>
                  <strong>{levelNames}</strong>
                </div>
                <div className="detail-item">
                  <span>Languages</span>
                  <strong>{coach.languages.join(', ')}</strong>
                </div>
              </div>
            </div>

            <div className="panel">
              <h3 className="panel-title">What students say</h3>
              <div className="reviews-grid">
                {sampleReviews.map((review) => (
                  <div className="review" key={review.name}>
                    <div className="review-head">
                      <Avatar initials={review.initials} accent={review.accent} size="sm" />
                      <div>
                        <strong>{review.name}</strong>
                        <span style={{ display: 'block' }}>
                          <Rating rating={5} />
                        </span>
                      </div>
                    </div>
                    <p>“{review.text}”</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="panel booking-card">
            <div className="booking-price">
              <strong>{formatMoney(coach.price, coach.currency)}</strong>
              <span>/ 45 min lesson</span>
            </div>

            <span className="booking-label">Lesson length</span>
            <div className="duration-row">
              {durations.map((item) => (
                <button
                  key={item.minutes}
                  className={cn('chip', duration === item.minutes && 'is-active')}
                  onClick={() => setDuration(item.minutes)}
                >
                  {item.minutes} min
                </button>
              ))}
            </div>

            <span className="booking-label">Choose a day</span>
            <div className="date-strip">
              {dates.map((value) => (
                <button
                  key={value}
                  className={cn('date-pill', date === value && 'is-active')}
                  onClick={() => chooseDate(value)}
                  aria-label={formatDate(value)}
                >
                  <span>{formatDate(value, { weekday: 'short' })}</span>
                  <strong>{formatDate(value, { day: 'numeric' })}</strong>
                </button>
              ))}
            </div>

            <span className="booking-label">
              {date ? `Times on ${relativeDate(date)}` : 'Available times'}
            </span>
            {date ? (
              <div className="time-grid">
                {times.map((slot) => (
                  <button
                    key={slot}
                    className={cn('time-pill', time === slot && 'is-active')}
                    onClick={() => {
                      setTime(slot)
                      setError('')
                    }}
                  >
                    {formatTime(slot)}
                  </button>
                ))}
              </div>
            ) : (
              <div className="time-placeholder">Pick a day to see open slots</div>
            )}

            <span className="booking-label">Your details</span>
            <div className="booking-fields">
              <input
                value={studentName}
                onChange={(event) => setStudentName(event.target.value)}
                placeholder="Your name"
                aria-label="Your name"
              />
              <input
                value={studentEmail}
                onChange={(event) => setStudentEmail(event.target.value)}
                placeholder="Email address"
                type="email"
                aria-label="Email address"
              />
            </div>

            <span className="booking-label">A note for {coach.name.split(' ')[0]} (optional)</span>
            <textarea
              className="booking-note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="What would you like to work on?"
            />

            {error && <p className="form-error-message">{error}</p>}

            <div className="booking-summary">
              <span>{duration} min lesson</span>
              <strong>{formatMoney(price, coach.currency)}</strong>
            </div>

            <button className="btn btn-violet btn-block" onClick={book}>
              <CalendarCheck size={17} />
              Book this lesson
            </button>
            <div className="trust-line">
              <ShieldCheck size={13} />
              No payment now — stored locally in this demo
            </div>
          </aside>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="value-strip">
            <div>
              <BadgeCheck size={20} />
              <span>Verified mentor</span>
            </div>
            <div>
              <Clock3 size={20} />
              <span>Flexible scheduling</span>
            </div>
            <div>
              <Globe2 size={20} />
              <span>Learn from anywhere</span>
            </div>
            <div>
              <Users size={20} />
              <span>{coach.students.toLocaleString()} students taught</span>
            </div>
          </div>
        </div>
      </section>

      {confirmed && (
        <div className="modal-backdrop" onClick={() => setConfirmed(false)}>
          <div className="modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true">
            <button className="modal-close" onClick={() => setConfirmed(false)} aria-label="Close">
              ×
            </button>
            <div className="modal-icon">
              <CalendarCheck size={24} />
            </div>
            <h2>Lesson booked!</h2>
            <p>Your slot with {coach.name} is saved. You can see it any time in My bookings.</p>
            <div className="modal-detail">
              <div>
                <span>Coach</span>
                <strong>{coach.name}</strong>
              </div>
              <div>
                <span>When</span>
                <strong>
                  {formatDate(date, { weekday: 'short', day: 'numeric', month: 'short' })} ·{' '}
                  {formatTime(time)}
                </strong>
              </div>
              <div>
                <span>Length</span>
                <strong>{duration} min</strong>
              </div>
              <div>
                <span>Price</span>
                <strong>{formatMoney(price, coach.currency)}</strong>
              </div>
            </div>
            <button
              className="btn btn-violet btn-block"
              onClick={() => {
                setConfirmed(false)
                navigate('/bookings')
              }}
            >
              View my bookings
              <ArrowRight size={16} />
            </button>
            <button
              className="btn btn-ghost btn-block"
              style={{ marginTop: 10 }}
              onClick={() => setConfirmed(false)}
            >
              Book another lesson
            </button>
          </div>
        </div>
      )}
    </>
  )
}
