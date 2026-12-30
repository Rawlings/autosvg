// Industries: a second way into the set, beside categories. A vector has ONE home (its category, what the thing is) and
// can appear in many industries (where it is used), so nothing is ever drawn twice. Only the labels are loaded up front;
// an industry's fields and names are fetched when it is picked, so hundreds of industries cost the page nothing.

export interface IndustryField {
  readonly id: string
  readonly label: string
  /** Vector names, shared freely between fields and industries. `pnpm set:check` fails for one that does not exist. */
  readonly names: readonly string[]
}

export interface Industry {
  readonly id: string
  readonly label: string
  readonly load: () => Promise<{ readonly fields: readonly IndustryField[] }>
}

export const INDUSTRIES: readonly Industry[] = [
  { id: 'agriculture', label: 'Agriculture', load: () => import('./industries/agriculture.ts') },
  { id: 'automotive', label: 'Automotive', load: () => import('./industries/automotive.ts') },
  { id: 'aviation', label: 'Aviation and airports', load: () => import('./industries/aviation.ts') },
  { id: 'beauty', label: 'Beauty and salon', load: () => import('./industries/beauty.ts') },
  { id: 'construction', label: 'Construction', load: () => import('./industries/construction.ts') },
  { id: 'education', label: 'Education', load: () => import('./industries/education.ts') },
  { id: 'energy', label: 'Energy and utilities', load: () => import('./industries/energy.ts') },
  { id: 'events', label: 'Events and entertainment', load: () => import('./industries/events.ts') },
  { id: 'fashion', label: 'Fashion and clothing', load: () => import('./industries/fashion.ts') },
  { id: 'finance', label: 'Finance and banking', load: () => import('./industries/finance.ts') },
  { id: 'public-safety', label: 'Fire, police and security', load: () => import('./industries/public-safety.ts') },
  { id: 'grocery', label: 'Food and grocery', load: () => import('./industries/grocery.ts') },
  { id: 'home-interior', label: 'Home and interior', load: () => import('./industries/home-interior.ts') },
  { id: 'electronics', label: 'IT and electronics', load: () => import('./industries/electronics.ts') },
  { id: 'legal', label: 'Legal and government', load: () => import('./industries/legal.ts') },
  { id: 'logistics', label: 'Logistics and warehousing', load: () => import('./industries/logistics.ts') },
  { id: 'manufacturing', label: 'Manufacturing and industry', load: () => import('./industries/manufacturing.ts') },
  { id: 'maritime', label: 'Maritime', load: () => import('./industries/maritime.ts') },
  { id: 'medical', label: 'Medical', load: () => import('./industries/medical.ts') },
  { id: 'music', label: 'Music and audio', load: () => import('./industries/music.ts') },
  { id: 'hospitality', label: 'Restaurants and hotels', load: () => import('./industries/hospitality.ts') },
  { id: 'sports', label: 'Sports and fitness', load: () => import('./industries/sports.ts') },
  { id: 'travel', label: 'Travel and tourism', load: () => import('./industries/travel.ts') },
  { id: 'veterinary', label: 'Veterinary and pets', load: () => import('./industries/veterinary.ts') },
]

export const industryById = (id: string): Industry | undefined => INDUSTRIES.find((i) => i.id === id)
