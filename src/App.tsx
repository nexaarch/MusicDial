import { CheckCircle2 } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { AppContext } from './app-context'
import type { AppContextValue, BookingInput } from './app-context'
import { Bookings } from './components/Bookings'
import { Explorer } from './components/Explorer'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Home } from './components/Home'
import { Onboard } from './components/Onboard'
import { Profile } from './components/Profile'
import { SignIn } from './components/SignIn'
import { Workshops } from './components/Workshops'
import { db } from './storage'
import type { AppUser, Booking, Coach } from './types'
import { makeId } from './utils'
import { navigate, useHashRoute } from './router'

export default function App() {
  const route = useHashRoute()
  const [coaches, setCoaches] = useState<Coach[]>(() => db.getCoaches())
  const [bookings, setBookings] = useState<Booking[]>(() => db.getBookings())
  const [workshops] = useState(() => db.getWorkshops())
  const [user, setUser] = useState<AppUser | null>(() => db.getUser())
  const [toastMessage, setToastMessage] = useState('')

  const toast = useCallback((message: string) => setToastMessage(message), [])

  useEffect(() => {
    if (!toastMessage) return
    const timer = window.setTimeout(() => setToastMessage(''), 2800)
    return () => window.clearTimeout(timer)
  }, [toastMessage])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        navigate('/coaches?focus=1')
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const titles: Record<string, string> = {
      home: 'Find your music coach',
      coaches: 'Find a coach',
      coach: 'Coach profile',
      bookings: 'My bookings',
      onboard: 'List yourself',
      signin: 'Sign in',
      workshops: 'Workshops',
    }
    document.title = `${titles[route.name] ?? 'Soulgeet'} · Soulgeet`
  }, [route.name])

  const signIn = useCallback((next: AppUser) => {
    db.saveUser(next)
    setUser(next)
  }, [])

  const signOut = useCallback(() => {
    db.saveUser(null)
    setUser(null)
    setToastMessage('Signed out')
  }, [])

  const addCoach = useCallback((coach: Coach) => {
    const next = [coach, ...coaches]
    db.saveCoaches(next)
    setCoaches(next)
  }, [coaches])

  const addBooking = useCallback(
    (input: BookingInput): Booking => {
      const booking: Booking = {
        id: makeId('booking'),
        coachId: input.coach.id,
        coachName: input.coach.name,
        coachAccent: input.coach.accent,
        date: input.date,
        time: input.time,
        duration: input.duration,
        price: input.price,
        currency: input.coach.currency,
        studentName: input.studentName,
        studentEmail: input.studentEmail,
        note: input.note,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      }
      const next = [booking, ...bookings]
      db.saveBookings(next)
      setBookings(next)
      return booking
    },
    [bookings],
  )

  const cancelBooking = useCallback((id: string) => {
    const next = bookings.map((booking) =>
      booking.id === id ? { ...booking, status: 'cancelled' as const } : booking,
    )
    db.saveBookings(next)
    setBookings(next)
  }, [bookings])

  const value = useMemo<AppContextValue>(
    () => ({
      coaches,
      bookings,
      workshops,
      user,
      navigate,
      toast,
      signIn,
      signOut,
      addCoach,
      addBooking,
      cancelBooking,
    }),
    [coaches, bookings, workshops, user, toast, signIn, signOut, addCoach, addBooking, cancelBooking],
  )

  const pages = {
    home: <Home />,
    coaches: <Explorer query={route.query} />,
    coach: <Profile coachId={route.id} />,
    bookings: <Bookings />,
    onboard: <Onboard />,
    signin: <SignIn />,
    workshops: <Workshops />,
  }

  return (
    <AppContext.Provider value={value}>
      <Header current={route.name === 'home' ? '/' : `/${route.name}`} />
      <main>{pages[route.name]}</main>
      <Footer />
      {toastMessage && (
        <div className="toast" role="status">
          <CheckCircle2 size={17} />
          {toastMessage}
        </div>
      )}
    </AppContext.Provider>
  )
}
