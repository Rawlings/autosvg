// How the set is organised: 8 sections and their categories. A category is a FOLDER (svg/<category>/<name>.svg), so
// every vector is in exactly one by construction and adding a vector never edits this file. This file only says what the
// categories are.
//
// The shape comes from two sources. PriceRunner's 14 top-level categories (Home & Interior, Garden & Patio, Toys &
// Hobbies, Computing, Health & Beauty, ...) say what real products and shops need vectors for. Lucide and Tabler
// (about 40 flat categories each: Arrows, Devices, Food, Weather, ...) say how a vector library keeps that findable.
// Ours has two levels like PriceRunner and a plain, flat list of names like Lucide.
//
// Rules, so the set stays orderly as it grows (NAMING.md has the full list):
//  - A vector lives in one category, chosen by what the thing IS, not by where it is used (a bell is `status`, even
//    though a shop might use it). Other ways to find it are search terms (`tags` in its batch file).
//  - A state is never a vector of its own (mic-off belongs to mic).
//  - Sections are fixed. A new category is a new folder plus an entry here, and needs a reason (NAMING.md).

export const SECTIONS = [
  { id: 'interface', label: 'Interface' },
  { id: 'content', label: 'Content and data' },
  { id: 'devices', label: 'Devices and media' },
  { id: 'people', label: 'People and access' },
  { id: 'commerce', label: 'Commerce' },
  { id: 'living', label: 'Home and living' },
  { id: 'world', label: 'Nature and world' },
  { id: 'activity', label: 'Making and play' },
] as const

export type SectionId = (typeof SECTIONS)[number]['id']

export interface Category {
  readonly id: string
  readonly section: SectionId
  readonly label: string
  /** What belongs here, in a line: the test for "does this vector go in this category?". */
  readonly about: string
  /** The PriceRunner category (or categories) this serves: where the next vectors are needed. */
  readonly shops?: string
}

export const CATEGORIES = [
  // Interface -----------------------------------------------------------------------------------------------------
  {
    id: 'actions',
    section: 'interface',
    label: 'Actions',
    about: 'Verbs a person triggers: edit, copy, send, search, undo.',
  },
  {
    id: 'controls',
    section: 'interface',
    label: 'Controls and layout',
    about: 'Parts of an interface: switches, menus, panes, grids, cursors, settings.',
  },
  {
    id: 'status',
    section: 'interface',
    label: 'Status and reactions',
    about: 'What state something is in, and how people respond to it: alerts, loading, likes.',
  },
  {
    id: 'shapes',
    section: 'interface',
    label: 'Shapes and symbols',
    about: 'Plain geometry and typographic marks with no subject of their own.',
  },

  // Content and data ----------------------------------------------------------------------------------------------
  {
    id: 'files',
    section: 'content',
    label: 'Files and writing',
    about: 'Documents, folders, books and the things used to keep or print them.',
  },
  {
    id: 'design',
    section: 'content',
    label: 'Design and drawing',
    about: 'Tools and marks for making an image: pens, paint, frames.',
  },
  {
    id: 'charts',
    section: 'content',
    label: 'Charts and maths',
    about: 'Measuring, counting, plotting: charts, gauges, operators.',
  },
  {
    id: 'code',
    section: 'content',
    label: 'Code and data',
    about: 'Software and data: code, version control, databases, networks of things.',
  },
  {
    id: 'time',
    section: 'content',
    label: 'Time and calendar',
    about: 'Clocks, dates and durations.',
  },

  // Devices and media ---------------------------------------------------------------------------------------------
  {
    id: 'computing',
    section: 'devices',
    label: 'Computing and devices',
    about: 'Computers, phones and what plugs into them.',
    shops: 'Computing, Phones & Wearables',
  },
  {
    id: 'connectivity',
    section: 'devices',
    label: 'Connectivity',
    about: 'Signals and links between devices: wireless, broadcast, casting.',
  },
  {
    id: 'sound',
    section: 'devices',
    label: 'Sound and music',
    about: 'Hearing and making sound: speakers, playback, instruments.',
    shops: 'Sound & Vision, Gaming & Entertainment (musical instruments)',
  },
  {
    id: 'photo',
    section: 'devices',
    label: 'Photo and video',
    about: 'Still and moving pictures, and showing them.',
    shops: 'Photography',
  },

  // People and access ---------------------------------------------------------------------------------------------
  {
    id: 'people',
    section: 'people',
    label: 'People and access',
    about: 'Who someone is and what they may do: accounts, identity, locks, visibility.',
  },
  {
    id: 'communication',
    section: 'people',
    label: 'Communication',
    about: 'Saying something to someone: mail, messages, calls, announcements.',
  },

  // Commerce ------------------------------------------------------------------------------------------------------
  {
    id: 'shopping',
    section: 'commerce',
    label: 'Shopping and payments',
    about: 'Buying and selling: baskets, prices, money, tickets, codes on products.',
    shops: 'the whole of PriceRunner: a shop, a basket, a price, a deal',
  },
  {
    id: 'fashion',
    section: 'commerce',
    label: 'Fashion and accessories',
    about: 'What is worn or carried.',
    shops: 'Clothing & Accessories',
  },

  // Home and living -----------------------------------------------------------------------------------------------
  {
    id: 'home',
    section: 'living',
    label: 'Home and furniture',
    about: 'The house and what is in it, apart from the kitchen.',
    shops: 'Home & Interior',
  },
  {
    id: 'food',
    section: 'living',
    label: 'Food and kitchen',
    about: 'What is eaten and drunk, and what it is cooked or kept in.',
    shops: 'Home & Interior (kitchen appliances, food and drink)',
  },
  {
    id: 'garden',
    section: 'living',
    label: 'Garden and outdoors',
    about: 'Gardening, camping and the things kept outside.',
    shops: 'Garden & Patio, Sports & Outdoor (camping)',
  },

  // Nature and world ----------------------------------------------------------------------------------------------
  {
    id: 'places',
    section: 'world',
    label: 'Direction and places',
    about: 'Where things are and how to get there: maps, arrows, landmarks and buildings.',
  },
  {
    id: 'transport',
    section: 'world',
    label: 'Transport',
    about: 'Vehicles and what keeps them moving or safe.',
    shops: 'Motor Transport',
  },
  {
    id: 'weather',
    section: 'world',
    label: 'Weather and sky',
    about: 'Conditions, the sun and moon, water falling.',
  },
  {
    id: 'nature',
    section: 'world',
    label: 'Nature and animals',
    about: 'Landscape, plants growing wild, animals and what they leave.',
  },

  // Making and play -----------------------------------------------------------------------------------------------
  {
    id: 'tools',
    section: 'activity',
    label: 'Tools and DIY',
    about: 'Things used to build, mend and measure.',
    shops: 'Do it yourself',
  },
  {
    id: 'health',
    section: 'activity',
    label: 'Health and sport',
    about: 'Looking after a body: medicine, exercise, winning.',
    shops: 'Health & Beauty, Sports & Outdoor',
  },
  {
    id: 'play',
    section: 'activity',
    label: 'Games and toys',
    about: 'Play, parties and toys.',
    shops: 'Toys & Hobbies, Kids & Family, Gaming & Entertainment',
  },
  {
    id: 'learning',
    section: 'activity',
    label: 'Science and learning',
    about: 'Ideas, school and the lab.',
  },
  {
    id: 'medical',
    section: 'activity',
    label: 'Medical',
    about: 'Medicine: instruments, anatomy, care and pharmacy.',
  },
  {
    id: 'sport',
    section: 'activity',
    label: 'Sport and fitness',
    about: 'Sports, their equipment and exercise.',
  },
  {
    id: 'science',
    section: 'activity',
    label: 'Science',
    about: 'Laboratory work and the natural sciences.',
  },
  {
    id: 'holidays',
    section: 'activity',
    label: 'Holidays and celebrations',
    about: 'Festive objects and occasions.',
  },
  {
    id: 'animals',
    section: 'world',
    label: 'Animals',
    about: 'Living creatures of land, sea and air.',
  },
  {
    id: 'space',
    section: 'world',
    label: 'Space',
    about: 'Astronomy and space flight.',
  },
  {
    id: 'buildings',
    section: 'world',
    label: 'Buildings and landmarks',
    about: 'Structures, architecture and places to visit.',
  },
  {
    id: 'energy',
    section: 'world',
    label: 'Energy and utilities',
    about: 'Power, water, gas and the grid.',
  },
  {
    id: 'agriculture',
    section: 'world',
    label: 'Farming',
    about: 'Farm machinery, crops and livestock keeping.',
  },
  {
    id: 'appliances',
    section: 'living',
    label: 'Appliances',
    about: 'Powered household and kitchen machines.',
  },
  {
    id: 'produce',
    section: 'living',
    label: 'Fresh produce and ingredients',
    about: 'Fruit, vegetables, grains and other raw foods.',
  },
  {
    id: 'drinks',
    section: 'living',
    label: 'Drinks',
    about: 'Beverages and what they are served in.',
  },
  {
    id: 'baby',
    section: 'living',
    label: 'Baby and child',
    about: 'What babies and small children use.',
  },
  {
    id: 'beauty',
    section: 'commerce',
    label: 'Beauty and grooming',
    about: 'Cosmetics, hair and personal care.',
  },
  {
    id: 'office',
    section: 'content',
    label: 'Office and stationery',
    about: 'Desk, paper and meeting supplies.',
  },
  {
    id: 'industry',
    section: 'activity',
    label: 'Industry and manufacturing',
    about: 'Factory machines, parts and materials.',
  },
  {
    id: 'safety',
    section: 'people',
    label: 'Safety and security',
    about: 'Protection, emergency and policing.',
  },
  {
    id: 'instruments',
    section: 'devices',
    label: 'Musical instruments',
    about: 'Things that are played.',
  },
] as const satisfies readonly Category[]

export type CategoryId = (typeof CATEGORIES)[number]['id']

const byId = new Map<string, Category>(CATEGORIES.map((c) => [c.id, c]))

/** The category with this id (a folder name under svg/), or undefined. */
export const categoryById = (id: string): Category | undefined => byId.get(id)

/** Where a category comes in the library's order; unknown ids sort last. */
export const categoryRank = (id: string): number => {
  const at = ORDER.indexOf(id)
  return at < 0 ? ORDER.length : at
}

const ORDER: readonly string[] = SECTIONS.flatMap((s) => CATEGORIES.filter((c) => c.section === s.id).map((c) => c.id))

/** The sections with their categories, in display order. */
export const bySection = (): readonly { id: SectionId; label: string; categories: readonly Category[] }[] =>
  SECTIONS.map((s) => ({ ...s, categories: CATEGORIES.filter((c) => c.section === s.id) }))
