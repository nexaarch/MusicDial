import { seedBookings, seedCoaches, seedWorkshops } from './data'
import type { AppUser, Booking, Coach, Workshop } from './types'

const KEYS = {
  coaches: 'musicdial.coaches.v1',
  bookings: 'musicdial.bookings.v1',
  workshops: 'musicdial.workshops.v1',
  user: 'musicdial.user.v1',
} as const

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* local storage may be unavailable — the app still works in memory */
  }
}

export const db = {
  getCoaches(): Coach[] {
    const stored = read<Coach[] | null>(KEYS.coaches, null)
    if (stored && Array.isArray(stored) && stored.length) return stored
    const seeded = seedCoaches()
    write(KEYS.coaches, seeded)
    return seeded
  },
  saveCoaches(coaches: Coach[]): void {
    write(KEYS.coaches, coaches)
  },
  getBookings(): Booking[] {
    return read<Booking[]>(KEYS.bookings, seedBookings)
  },
  saveBookings(bookings: Booking[]): void {
    write(KEYS.bookings, bookings)
  },
  getWorkshops(): Workshop[] {
    return read<Workshop[]>(KEYS.workshops, seedWorkshops)
  },
  getUser(): AppUser | null {
    return read<AppUser | null>(KEYS.user, null)
  },
  saveUser(user: AppUser | null): void {
    if (user) write(KEYS.user, user)
    else {
      try {
        localStorage.removeItem(KEYS.user)
      } catch {
        /* storage unavailable */
      }
    }
  },
}
