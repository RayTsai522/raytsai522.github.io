export interface TripOverview {
  title: string
  edition: string
  dateRange: string
  totalDuration: string
  destination: string
  travelersCount: number
  travelersNotes: string
  season: string
  temperature: string
  specialEvents: string[]
}

export interface FlightDetail {
  airport: string
  time: string
}

export interface FlightInfo {
  airline: string
  flightNumber: string
  departure: FlightDetail
  arrival: FlightDetail
  notes?: string
  checkInCounter?: string
}

export interface TransitNote {
  title: string
  badge: string
  desc: string
  cost?: string
  notes?: string
}

export interface Milestone {
  id: string
  time: string
  tag: string
  titleZh: string
  titleEn?: string
  caption?: string
  desc: string
  editorialNote?: string
  mustVisit?: boolean
  transitType?: 'jr' | 'taxi' | 'subway' | 'bus' | 'walk' | 'flight'
}

export interface Accommodation {
  id: string
  nameZh: string
  nameEn: string
  address: string
  stayDates: string
  checkInTime: string
  checkOutTime: string
  highlights: string
  googleMapQuery: string
}

export interface DayPlan {
  day: number
  date: string
  weekday: string
  themeEn: string
  themeZh: string
  quote: string
  flight?: FlightInfo
  accommodationName: string
  transitNotes?: TransitNote[]
  milestones: Milestone[]
}

export interface GourmetItem {
  id: string
  name: string
  nameJp: string
  region: string
  categoryType?: 'restaurant' | 'sweets' | 'souvenir'
  categoryLabel: string
  subCategory: string
  address: string
  distance: string
  hours: string
  bookingPolicy: string
  highlight: string
  groupTipFor6: string
  googleMapsUrl: string
}

export interface ChecklistItem {
  id: string
  text: string
  tip?: string
  checked: boolean
}

export interface PackingCategory {
  id: string
  categoryName: string
  items: ChecklistItem[]
}
