import { ArrowRight, CalendarDays, Clock3, Users } from 'lucide-react'
import { useState } from 'react'
import type { CSSProperties } from 'react'
import { useApp } from '../app-context'
import { levels } from '../data'
import type { Workshop } from '../types'
import { formatDate, formatMoney } from '../utils'

export function Workshops() {
  const { workshops, navigate } = useApp()
  const [reserved, setReserved] = useState<Workshop | null>(null)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumbs">
            <button className="crumb-button" onClick={() => navigate('/')}>
              Home
            </button>
            <span>/</span>
            <span>Workshops</span>
          </div>
          <h1>Learn together, live.</h1>
          <p>Short group sessions with great teachers. Bring your questions and your instrument.</p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="workshop-grid workshop-grid-large">
            {workshops.map((workshop) => (
              <article className="workshop-card" key={workshop.id} style={{ '--accent': workshop.accent } as CSSProperties}>
                <span className="workshop-date">
                  <CalendarDays size={13} />
                  {formatDate(workshop.date, { weekday: 'long', day: 'numeric', month: 'long' })}
                </span>
                <h3 className="workshop-title">{workshop.title}</h3>
                <p className="workshop-desc">{workshop.description}</p>
                <div className="workshop-meta">
                  <span><Clock3 size={13} /> {workshop.time} · {workshop.duration}</span>
                  <span><Users size={13} /> {workshop.seatsLeft} of {workshop.seats} seats left</span>
                  <span className="tag">
                    {levels.find((level) => level.id === workshop.level)?.name}
                  </span>
                </div>
                <div className="workshop-foot">
                  <span>with <strong>{workshop.host}</strong></span>
                  <span><strong>{formatMoney(workshop.price, workshop.currency)}</strong></span>
                </div>
                <button className="btn btn-violet btn-block" style={{ marginTop: 16 }} onClick={() => setReserved(workshop)}>
                  Reserve a seat
                  <ArrowRight size={16} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {reserved && (
        <div className="modal-backdrop" onClick={() => setReserved(null)}>
          <div className="modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true">
            <button className="modal-close" onClick={() => setReserved(null)} aria-label="Close">
              ×
            </button>
            <div className="modal-icon">
              <CalendarDays size={24} />
            </div>
            <h2>Seat reserved</h2>
            <p>You are on the list for this workshop. This demo keeps the confirmation on screen only.</p>
            <div className="modal-detail">
              <div><span>Workshop</span><strong>{reserved.title}</strong></div>
              <div><span>Host</span><strong>{reserved.host}</strong></div>
              <div>
                <span>When</span>
                <strong>
                  {formatDate(reserved.date, { day: 'numeric', month: 'short' })} · {reserved.time}
                </strong>
              </div>
              <div><span>Price</span><strong>{formatMoney(reserved.price, reserved.currency)}</strong></div>
            </div>
            <button className="btn btn-violet btn-block" onClick={() => setReserved(null)}>
              Done
            </button>
          </div>
        </div>
      )}
    </>
  )
}
