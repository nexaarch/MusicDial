export type LevelId =
  | 'beginner'
  | 'improver'
  | 'intermediate'
  | 'advanced'
  | 'performer'

export type Role = 'student' | 'coach'

export interface Level {
  id: LevelId
  name: string
  range: string
  short: string
  description: string
}

export interface Coach {
  id: string
  name: string
  headline: string
  city: string
  country: string
  online: boolean
  inPerson: boolean
  instruments: string[]
  genres: string[]
  levels: LevelId[]
  experience: number
  rating: number
  reviews: number
  students: number
  price: number
  currency: string
  languages: string[]
  bio: string
  accent: string
  initials: string
  availability: Record<string, string[]>
  featured?: boolean
  verified?: boolean
  createdAt: string
}

export interface Booking {
  id: string
  coachId: string
  coachName: string
  coachAccent: string
  date: string
  time: string
  duration: number
  price: number
  currency: string
  studentName: string
  studentEmail: string
  note: string
  status: 'confirmed' | 'cancelled'
  createdAt: string
}

export interface Workshop {
  id: string
  title: string
  host: string
  date: string
  time: string
  duration: string
  price: number
  currency: string
  seats: number
  seatsLeft: number
  level: LevelId
  accent: string
  description: string
}

export interface AppUser {
  name: string
  email: string
  role: Role
}
