import { ArrowUpRight, MapPin, Video } from 'lucide-react'
import type { Coach } from '../types'
import { formatMoney } from '../utils'
import { CoachAvatar, Rating, VerifiedBadge } from './ui'

export function CoachCard({ coach, onOpen }: { coach: Coach; onOpen: () => void }) {
  return (
    <article className="coach-card" onClick={onOpen} tabIndex={0} role="button" onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        onOpen()
      }
    }}>
      <div className="coach-card-top">
        <CoachAvatar coach={coach} size="md" />
        <div className="coach-card-identity">
          <div className="coach-name-row">
            <h3 className="coach-name">{coach.name}</h3>
            {coach.verified && <VerifiedBadge />}
          </div>
          <p className="coach-headline">{coach.headline}</p>
        </div>
        <Rating rating={coach.rating} />
      </div>

      <div className="coach-meta">
        <span>
          <MapPin size={13} />
          {coach.city}
        </span>
        <span>
          <Video size={13} />
          {coach.online ? 'Online' : 'In person'}
          {coach.online && coach.inPerson ? ' + in person' : ''}
        </span>
        <span>{coach.experience} yrs</span>
      </div>

      <div className="coach-tags">
        {coach.instruments.slice(0, 2).map((instrument) => (
          <span className="tag" key={instrument}>
            {instrument}
          </span>
        ))}
        {coach.genres.slice(0, 1).map((genre) => (
          <span className="tag tag-line" key={genre}>
            {genre}
          </span>
        ))}
      </div>

      <div className="coach-card-foot">
        <div className="price-block">
          <small>per lesson</small>
          <strong>{formatMoney(coach.price, coach.currency)}</strong>
        </div>
        <span className="card-cta" aria-hidden="true">
          <ArrowUpRight size={19} />
        </span>
      </div>
    </article>
  )
}
