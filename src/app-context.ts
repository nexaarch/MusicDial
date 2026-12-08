import { createContext, useContext } from 'react'
import type { AppUser, Booking, Coach, Workshop } from './types'

export interface BookingInput {
  coach: Coach
  date: string
  time: string
  duration: number
  price: number
  note: string
  studentName: string
  studentEmail: string
}

export interface AppContextValue {
  coaches: Coach[]
  bookings: Booking[]
  workshops: Workshop[]
  user: AppUser | null
  navigate: (path: string) => void
  toast: (message: string) => void
  signIn: (user: AppUser) => void
  signOut: () => void
  addCoach: (coach: Coach) => void
  addBooking: (input: BookingInput) => Booking
  cancelBooking: (id: string) => void
}

export const AppContext = createContext<AppContextValue | null>(null)

export function useApp(): AppContextValue {
  const value = useContext(AppContext)
  if (!value) throw new Error('useApp must be used inside AppContext')
  return value
}
