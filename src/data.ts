import type { Booking, Coach, Level, Workshop } from './types'

export const levels: Level[] = [
  {
    id: 'beginner',
    name: 'Beginner',
    range: 'Day one',
    short: 'New to music',
    description: 'First notes, rhythm and your first song',
  },
  {
    id: 'improver',
    name: 'Improver',
    range: 'Know the basics',
    short: 'Finding your feet',
    description: 'Scales, chords and playing with others',
  },
  {
    id: 'intermediate',
    name: 'Intermediate',
    range: 'Playing confidently',
    short: 'Finding your sound',
    description: 'Genre styles, improvisation and technique',
  },
  {
    id: 'advanced',
    name: 'Advanced',
    range: 'Serious practice',
    short: 'Deepening craft',
    description: 'Interpretation, theory and performance',
  },
  {
    id: 'performer',
    name: 'Performer',
    range: 'On stage',
    short: 'Ready for the stage',
    description: 'Stage craft, recording and your career',
  },
]

export const instruments = [
  'Piano',
  'Guitar',
  'Vocals',
  'Violin',
  'Drums',
  'Bass',
  'Cello',
  'Flute',
  'Tabla',
  'Ukulele',
  'Music Production',
  'Songwriting',
]

export const genres = [
  'Classical',
  'Jazz',
  'Pop',
  'Rock',
  'Hindustani',
  'Carnatic',
  'Blues',
  'Folk',
  'Electronic',
  'Flamenco',
  'Afrobeats',
  'Film music',
]

export const accents = [
  '#8b5cf6',
  '#f4b95b',
  '#5ec5a5',
  '#ef8ba6',
  '#6aa9f5',
  '#c58df0',
  '#e08b6a',
  '#7fc98b',
]

const timeOptions = ['09:00', '10:30', '12:00', '14:00', '16:00', '18:30', '20:00']

function hash(text: string): number {
  let value = 0
  for (let i = 0; i < text.length; i += 1) {
    value = (value * 31 + text.charCodeAt(i)) | 0
  }
  return Math.abs(value)
}

function isoDate(daysFromNow: number): string {
  const date = new Date()
  date.setHours(12, 0, 0, 0)
  date.setDate(date.getDate() + daysFromNow)
  return date.toISOString().slice(0, 10)
}

export function generateAvailability(id: string): Record<string, string[]> {
  const seed = hash(id)
  const result: Record<string, string[]> = {}
  for (let day = 1; day <= 14; day += 1) {
    const value = (seed >> (day % 8)) + day * 7
    if (value % 4 === 0) continue
    const count = 2 + (value % 4)
    const slots: string[] = []
    for (let i = 0; i < count; i += 1) {
      slots.push(timeOptions[(value + i * 2) % timeOptions.length])
    }
    result[isoDate(day)] = [...new Set(slots)].sort()
  }
  return result
}

interface SeedCoach
  extends Omit<
    Coach,
    'id' | 'accent' | 'initials' | 'availability' | 'createdAt' | 'verified'
  > {}

const rawCoaches: SeedCoach[] = [
  {
    name: 'Ananya Rao',
    headline: 'Piano & Hindustani vocals',
    city: 'Bengaluru',
    country: 'India',
    online: true,
    inPerson: true,
    instruments: ['Piano', 'Vocals'],
    genres: ['Hindustani', 'Classical', 'Film music'],
    levels: ['beginner', 'improver', 'intermediate', 'advanced'],
    experience: 12,
    rating: 4.9,
    reviews: 128,
    students: 640,
    price: 1200,
    currency: '₹',
    languages: ['English', 'Hindi', 'Kannada'],
    bio: 'I teach the way I wish I had been taught: patient, curious and grounded in music theory that actually makes sense. Whether you want to play your first film tune or deepen your raga practice, we will build a routine that fits your life.',
    featured: true,
  },
  {
    name: 'Daniel Kim',
    headline: 'Jazz & fingerstyle guitar',
    city: 'Seoul',
    country: 'South Korea',
    online: true,
    inPerson: false,
    instruments: ['Guitar'],
    genres: ['Jazz', 'Blues', 'Folk'],
    levels: ['improver', 'intermediate', 'advanced', 'performer'],
    experience: 16,
    rating: 4.9,
    reviews: 96,
    students: 410,
    price: 45,
    currency: '$',
    languages: ['English', 'Korean'],
    bio: 'From the first jazz chord to a full solo set, I help guitarists find their own voice. Expect practical improvisation exercises, ear training and a lot of playing — not just talking.',
    featured: true,
  },
  {
    name: 'Sofia Marchetti',
    headline: 'Violin, classical & film',
    city: 'Milan',
    country: 'Italy',
    online: true,
    inPerson: true,
    instruments: ['Violin'],
    genres: ['Classical', 'Film music'],
    levels: ['beginner', 'improver', 'intermediate', 'advanced', 'performer'],
    experience: 14,
    rating: 4.8,
    reviews: 74,
    students: 320,
    price: 50,
    currency: '€',
    languages: ['English', 'Italian'],
    bio: 'A conservatory-trained violinist who believes technique should serve the music. I work on posture, tone and expressive playing with students preparing for exams, auditions or simply the joy of it.',
    featured: true,
  },
  {
    name: 'Marcus Bell',
    headline: 'Drums & percussion',
    city: 'London',
    country: 'UK',
    online: true,
    inPerson: true,
    instruments: ['Drums'],
    genres: ['Rock', 'Jazz', 'Pop', 'Afrobeats'],
    levels: ['beginner', 'improver', 'intermediate', 'advanced'],
    experience: 11,
    rating: 4.8,
    reviews: 63,
    students: 280,
    price: 40,
    currency: '£',
    languages: ['English'],
    bio: 'Groove, timing and confidence behind the kit. My lessons mix rudiments with real songs so you sound good from week one — whether you are playing in a band or at home with a practice pad.',
    featured: true,
  },
  {
    name: 'Priya Nair',
    headline: 'Carnatic vocal & beginner piano',
    city: 'Chennai',
    country: 'India',
    online: true,
    inPerson: true,
    instruments: ['Vocals', 'Piano'],
    genres: ['Carnatic', 'Classical'],
    levels: ['beginner', 'improver', 'intermediate', 'advanced'],
    experience: 18,
    rating: 5.0,
    reviews: 112,
    students: 520,
    price: 900,
    currency: '₹',
    languages: ['English', 'Tamil', 'Hindi'],
    bio: 'Eighteen years of teaching Carnatic music to children and adults. I focus on voice culture, swara practice and building a strong foundation — with plenty of encouragement along the way.',
    featured: true,
  },
  {
    name: 'Leo Fernández',
    headline: 'Classical & flamenco guitar',
    city: 'Barcelona',
    country: 'Spain',
    online: true,
    inPerson: false,
    instruments: ['Guitar'],
    genres: ['Flamenco', 'Classical', 'Folk'],
    levels: ['beginner', 'improver', 'intermediate', 'advanced', 'performer'],
    experience: 9,
    rating: 4.7,
    reviews: 48,
    students: 190,
    price: 42,
    currency: '€',
    languages: ['English', 'Spanish', 'Catalan'],
    bio: 'I teach both the discipline of classical technique and the fire of flamenco. Lessons are relaxed, structured around your goals and full of repertoire you will actually enjoy playing.',
  },
  {
    name: 'Yuki Tanaka',
    headline: 'Piano for kids & adults',
    city: 'Tokyo',
    country: 'Japan',
    online: true,
    inPerson: true,
    instruments: ['Piano'],
    genres: ['Classical', 'Pop', 'Film music'],
    levels: ['beginner', 'improver', 'intermediate'],
    experience: 13,
    rating: 4.9,
    reviews: 87,
    students: 380,
    price: 5000,
    currency: '¥',
    languages: ['Japanese', 'English'],
    bio: 'A patient, playful approach to piano. I tailor every lesson to the student in front of me — from first fifths to animated film scores — and keep practice short, smart and rewarding.',
  },
  {
    name: 'Aisha Bello',
    headline: 'Vocals, afrobeats & keyboard',
    city: 'Lagos',
    country: 'Nigeria',
    online: true,
    inPerson: false,
    instruments: ['Vocals', 'Piano'],
    genres: ['Afrobeats', 'Pop', 'Folk'],
    levels: ['beginner', 'improver', 'intermediate', 'advanced'],
    experience: 8,
    rating: 4.8,
    reviews: 55,
    students: 240,
    price: 35,
    currency: '$',
    languages: ['English', 'Yoruba'],
    bio: 'Find your voice and learn to record it. I blend vocal technique with songwriting and basic production so you can turn an idea into a finished track.',
  },
  {
    name: 'Noah Williams',
    headline: 'Music production & beatmaking',
    city: 'Berlin',
    country: 'Germany',
    online: true,
    inPerson: false,
    instruments: ['Music Production', 'Bass'],
    genres: ['Electronic', 'Hip-hop', 'Pop'],
    levels: ['beginner', 'improver', 'intermediate', 'advanced', 'performer'],
    experience: 10,
    rating: 4.9,
    reviews: 71,
    students: 310,
    price: 55,
    currency: '€',
    languages: ['English', 'German'],
    bio: 'From a blank session to a release-ready track. I teach arrangement, sound design and mixing using your DAW, with homework that is basically making music.',
  },
  {
    name: 'Camila Torres',
    headline: 'Singing & songwriting',
    city: 'Mexico City',
    country: 'Mexico',
    online: true,
    inPerson: true,
    instruments: ['Vocals', 'Songwriting'],
    genres: ['Pop', 'Folk', 'Rock'],
    levels: ['beginner', 'improver', 'intermediate', 'advanced'],
    experience: 12,
    rating: 4.7,
    reviews: 42,
    students: 175,
    price: 38,
    currency: '$',
    languages: ['Spanish', 'English'],
    bio: 'Singing is storytelling. I help you build a healthy technique, write honest songs and perform them without fear. All levels and all accents welcome.',
  },
  {
    name: 'Ishaan Verma',
    headline: 'Tabla & Indian rhythm',
    city: 'Mumbai',
    country: 'India',
    online: true,
    inPerson: true,
    instruments: ['Tabla', 'Drums'],
    genres: ['Hindustani', 'Classical', 'Folk'],
    levels: ['beginner', 'improver', 'intermediate', 'advanced'],
    experience: 15,
    rating: 4.9,
    reviews: 68,
    students: 295,
    price: 800,
    currency: '₹',
    languages: ['Hindi', 'English', 'Marathi'],
    bio: 'Learn tabla with clear bols, solid laya and a lot of listening. I teach traditional compositions alongside contemporary grooves so you can accompany any style.',
  },
  {
    name: 'Elena Petrova',
    headline: 'Cello for all ages',
    city: 'Prague',
    country: 'Czechia',
    online: true,
    inPerson: true,
    instruments: ['Cello'],
    genres: ['Classical', 'Film music', 'Folk'],
    levels: ['beginner', 'improver', 'intermediate', 'advanced', 'performer'],
    experience: 17,
    rating: 4.8,
    reviews: 59,
    students: 265,
    price: 45,
    currency: '€',
    languages: ['English', 'Czech', 'Russian'],
    bio: 'A warm, structured cello practice for children and adults. We build a beautiful sound from the first week, then grow your repertoire and confidence together.',
  },
]

export function seedCoaches(): Coach[] {
  return rawCoaches.map((coach, index) => {
    const id = `coach-${index + 1}`
    return {
      ...coach,
      id,
      accent: accents[index % accents.length],
      initials: coach.name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2),
      availability: generateAvailability(id),
      verified: true,
      createdAt: new Date(Date.now() - (index + 1) * 86400000 * 12).toISOString(),
    }
  })
}

export const seedWorkshops: Workshop[] = [
  {
    id: 'w1',
    title: 'Find your voice in 60 minutes',
    host: 'Camila Torres',
    date: isoDate(5),
    time: '18:00',
    duration: '60 min',
    price: 12,
    currency: '$',
    seats: 30,
    seatsLeft: 9,
    level: 'beginner',
    accent: '#f4b95b',
    description: 'A practical group session on breathing, tone and singing without hesitation.',
  },
  {
    id: 'w2',
    title: 'Jazz chords, demystified',
    host: 'Daniel Kim',
    date: isoDate(8),
    time: '19:30',
    duration: '75 min',
    price: 15,
    currency: '$',
    seats: 24,
    seatsLeft: 14,
    level: 'intermediate',
    accent: '#8b5cf6',
    description: 'Build usable voicings and a simple improvisation framework you can use tonight.',
  },
  {
    id: 'w3',
    title: 'Your first beat: production basics',
    host: 'Noah Williams',
    date: isoDate(11),
    time: '17:00',
    duration: '90 min',
    price: 18,
    currency: '$',
    seats: 20,
    seatsLeft: 6,
    level: 'beginner',
    accent: '#5ec5a5',
    description: 'Bring a laptop and leave with the skeleton of a track you made yourself.',
  },
]

export const seedBookings: Booking[] = []
