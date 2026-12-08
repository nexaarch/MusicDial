import { Check, Star } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import type { Coach } from '../types'
import { cn } from '../utils'

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className="brand">
      <span className="brand-mark" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M9.5 16.5V5.2L19 3.2v11.3"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ellipse cx="6.7" cy="17.2" rx="2.9" ry="2.4" transform="rotate(-20 6.7 17.2)" fill="currentColor" />
          <ellipse cx="16.2" cy="15.2" rx="2.9" ry="2.4" transform="rotate(-20 16.2 15.2)" fill="currentColor" opacity="0.85" />
        </svg>
      </span>
      <span className={cn('brand-name', light && 'text-white')}>
        Soul<span>geet</span>
      </span>
    </span>
  )
}

export function Avatar({
  initials,
  accent,
  size = 'md',
}: {
  initials: string
  accent: string
  size?: 'sm' | 'md' | 'lg'
}) {
  return (
    <span
      className={cn('avatar', `avatar-${size}`)}
      style={{ '--accent': accent } as CSSProperties}
      aria-hidden="true"
    >
      {initials}
    </span>
  )
}

export function CoachAvatar({ coach, size = 'md' }: { coach: Coach; size?: 'sm' | 'md' | 'lg' }) {
  return <Avatar initials={coach.initials} accent={coach.accent} size={size} />
}

export function Rating({ rating, reviews }: { rating: number; reviews?: number }) {
  return (
    <span className="rating">
      <Star size={14} strokeWidth={2} />
      {rating.toFixed(1)}
      {reviews !== undefined && <span>({reviews})</span>}
    </span>
  )
}

export function VerifiedBadge() {
  return (
    <span className="verified" title="Verified coach">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-label="Verified">
        <path d="M12 1.8l2.4 1.7 2.9-.2 1 2.7 2.4 1.6-.7 2.8.7 2.8-2.4 1.6-1 2.7-2.9-.2L12 21.2l-2.4-1.7-2.9.2-1-2.7-2.4-1.6.7-2.8-.7-2.8 2.4-1.6 1-2.7 2.9.2L12 1.8z" />
        <path d="m8.6 12.1 2.2 2.2 4.6-4.6" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

export function CheckItem({ children }: { children: ReactNode }) {
  return (
    <span className="check-item">
      <Check size={15} strokeWidth={2.5} />
      {children}
    </span>
  )
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <div className="empty-state">
      <div className="modal-icon" style={{ margin: '0 auto', background: 'var(--violet-soft)', color: 'var(--violet)' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  )
}
