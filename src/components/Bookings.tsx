import { ArrowRight, Clock3, MapPin } from 'lucide-react'
import { useApp } from '../app-context'
import { formatDate, formatMoney, formatTime } from '../utils'
import { EmptyState } from './ui'

export function Bookings() {
  const { bookings, cancelBooking, navigate, toast } = useApp()
  const today = new Date().toISOString().slice(0, 10)
  const upcoming = bookings.filter((item) => item.status === 'confirmed' && item.date >= today)
  const past = bookings.filter((item) => item.status !== 'confirmed' || item.date < today)

  const renderBooking = (booking: (typeof bookings)[number]) => (
    <div className={cnBooking(booking.status)} key={booking.id}>
      <div className="booking-date-box">
        <strong>{formatDate(booking.date, { day: 'numeric' })}</strong>
        <span>{formatDate(booking.date, { month: 'short' })}</span>
      </div>
      <div className="booking-item-main">
        <h3>{booking.coachName}</h3>
        <p>
          <Clock3 size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
          {formatTime(booking.time)} · {booking.duration} min
          <span style={{ marginLeft: 12 }}>
            <MapPin size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
            {formatDate(booking.date, { weekday: 'long', day: 'numeric', month: 'long' })}
          </span>
        </p>
        {booking.note && <p style={{ marginTop: 6, fontStyle: 'italic' }}>“{booking.note}”</p>}
      </div>
      <div className="booking-when">
        <strong>{formatMoney(booking.price, booking.currency)}</strong>
        <span>{booking.status === 'cancelled' ? 'Cancelled' : 'Confirmed'}</span>
      </div>
      <div className="booking-actions">
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => navigate(`/coach/${booking.coachId}`)}
        >
          View coach
        </button>
        {booking.status === 'confirmed' && booking.date >= today && (
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => {
              cancelBooking(booking.id)
              toast('Lesson cancelled')
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  )

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumbs">
            <button className="crumb-button" onClick={() => navigate('/')}>
              Home
            </button>
            <span>/</span>
            <span>My bookings</span>
          </div>
          <h1>Your lessons, all in one place.</h1>
          <p>Everything you book stays here in this browser. Show up, play, repeat.</p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          {upcoming.length > 0 && (
            <div style={{ marginBottom: 42 }}>
              <div className="section-head" style={{ marginBottom: 18 }}>
                <div>
                  <span className="eyebrow">Coming up</span>
                  <h2 className="section-title" style={{ fontSize: 28 }}>
                    Upcoming lessons
                  </h2>
                </div>
              </div>
              <div className="booking-list">{upcoming.map(renderBooking)}</div>
            </div>
          )}

          {past.length > 0 && (
            <div>
              <div className="section-head" style={{ marginBottom: 18 }}>
                <div>
                  <span className="eyebrow">History</span>
                  <h2 className="section-title" style={{ fontSize: 28 }}>
                    Past & cancelled
                  </h2>
                </div>
              </div>
              <div className="booking-list">{past.map(renderBooking)}</div>
            </div>
          )}

          {bookings.length === 0 && (
            <EmptyState
              title="No lessons booked yet"
              description="Find a coach who matches your level and grab a time that works for you."
              action={
                <button className="btn btn-violet" onClick={() => navigate('/coaches')}>
                  Find a coach
                  <ArrowRight size={16} />
                </button>
              }
            />
          )}
        </div>
      </section>
    </>
  )
}

function cnBooking(status: string) {
  return status === 'cancelled' ? 'booking-item is-cancelled' : 'booking-item'
}
