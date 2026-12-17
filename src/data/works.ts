export type WorkCategory = '35mm-film' | 'sports-caa' | 'editorial' | 'stage'

export interface PhotoWork {
  id: string
  catalogNo: string
  title: string
  subtitle: string
  category: WorkCategory
  categoryLabel: string
  year: string
  location: string
  publication: string
  medium: string
  src: string
  aspect: 'landscape' | 'portrait'
  story: string
  accent: 'cyan' | 'magenta' | 'yellow' | 'vermilion'
  featured?: boolean
  printId?: string
}

export interface PrintSizeOption {
  id: string
  label: string
  dimensions: string
  price: number
}

export type FrameOption = 'unframed' | 'black-gallery' | 'natural-maple'

export interface PrintEdition {
  id: string
  catalogNo: string
  workId?: string
  title: string
  subtitle: string
  src: string
  type: 'limited' | 'open' | 'zine'
  typeLabel: string
  editionText: string
  remaining: number
  totalEdition?: number
  paperSpec: string
  accent: 'cyan' | 'magenta' | 'yellow' | 'vermilion'
  sizes: PrintSizeOption[]
  description: string
}

export const PHOTO_WORKS: PhotoWork[] = [
  {
    id: 'come-at-me-irma',
    catalogNo: 'CAT. 001',
    title: 'Come at Me, Irma',
    subtitle: 'Hurricane Preparation, Winter Park',
    category: 'editorial',
    categoryLabel: 'Editorial & Doc',
    year: '2017',
    location: 'Winter Park, FL',
    publication: 'NSPA 2018 Photojournalist of the Year (2nd Place)',
    medium: 'Fujifilm X-T2 · Natural Overcast',
    src: '/photos/come-at-me-irma.jpg',
    aspect: 'landscape',
    story:
      'Bennett O’Connor crouches to finish spray-painting plywood bolted over the family windows hours before Hurricane Irma swept through Central Florida. Heavy storm clouds diffused the midday light, turning raw plywood, crimson aerosol, and cobalt shorts into a graphic study of defiance.',
    accent: 'vermilion',
    featured: true,
    printId: 'print-irma',
  },
  {
    id: 'trichrome-boulevard',
    catalogNo: 'CAT. 002',
    title: 'Trichrome Boulevard',
    subtitle: 'Introducing Me — 35mm C-41 Series',
    category: '35mm-film',
    categoryLabel: '35mm Film',
    year: '2025',
    location: 'Dirty Little Library',
    publication: 'Introducing Me Zine · @loco__',
    medium: '35mm Film · Hand-Developed C-41 & Scanned',
    src: '/photos/trichrome-boulevard.jpg',
    aspect: 'portrait',
    story:
      'From the "Introducing Me" zine — part of 80+ rolls exposed, C-41 processed in a Paterson tank, and scanned by hand over ten months. Street rain and color channel separation collide in electric cyan, magenta, and cadmium yellow.',
    accent: 'cyan',
    featured: true,
    printId: 'print-trichrome',
  },
  {
    id: 'oberon-aisle',
    catalogNo: 'CAT. 003',
    title: 'Oberon',
    subtitle: 'A Midsummer Night’s Dream — Final Dress',
    category: 'stage',
    categoryLabel: 'Stage & Theatre',
    year: '2018',
    location: 'Winter Park, FL',
    publication: 'NSPA 2018 Photojournalist of the Year Portfolio',
    medium: 'Fujifilm X-T2 · Single Follow-Spot Chiaroscuro',
    src: '/photos/oberon-aisle.jpg',
    aspect: 'portrait',
    story:
      'Jake DiClemente enters down the darkened theater aisle during final dress rehearsal. Captured in a twenty-second window by metering strictly for the harsh rear spotlight—letting the absence of light sculpt figure and shadow.',
    accent: 'magenta',
    featured: true,
    printId: 'print-oberon',
  },
  {
    id: '100-yard-fly',
    catalogNo: 'CAT. 004',
    title: '100 Yard Fly',
    subtitle: 'District Final — Lane Center',
    category: 'sports-caa',
    categoryLabel: 'Sports & CAA',
    year: '2017',
    location: 'Orlando, FL',
    publication: 'NSPA 2018 Photojournalist of the Year Portfolio',
    medium: 'Fujifilm X-T2 · 70–200mm Telephoto',
    src: '/photos/100-yard-fly.jpg',
    aspect: 'landscape',
    story:
      'Matthew Degtyar erupts out of electric-blue water during his first-place District Final in the Boys 100 Yard Butterfly. Pre-focused dead center in the lane to catch the split-second breath through flying spray.',
    accent: 'cyan',
    featured: true,
    printId: 'print-fly',
  },
  {
    id: 'turquoise-lighthouse',
    catalogNo: 'CAT. 005',
    title: 'Coastline Beacon',
    subtitle: 'Introducing Me — 35mm C-41 Series',
    category: '35mm-film',
    categoryLabel: '35mm Film',
    year: '2025',
    location: 'Coastal Study',
    publication: 'Introducing Me Zine · Dirty Little Library',
    medium: '35mm Color Negative · Self-Developed C-41',
    src: '/photos/turquoise-lighthouse.jpg',
    aspect: 'portrait',
    story:
      'Symmetrical wooden boardwalk leading to an octagonal white lighthouse under a saturated turquoise sky. Analog grain and dust left honest—"meeting a human standard in the digital day."',
    accent: 'yellow',
    printId: 'print-lighthouse',
  },
  {
    id: 'caa-mens-soccer',
    catalogNo: 'CAT. 006',
    title: 'Kasper Lehm — Mid-Strike',
    subtitle: 'Elon Men’s Soccer · CAA Conference Play',
    category: 'sports-caa',
    categoryLabel: 'Sports & CAA',
    year: '2021',
    location: 'Rudd Field, Elon, NC',
    publication: 'Elon University Athletics / CAA',
    medium: 'Digital Telephoto · Sideline Credential',
    src: '/photos/caa-mens-soccer.jpg',
    aspect: 'landscape',
    story:
      'Senior defender Kasper Lehm—later named CAA Defensive Player of the Week—drives downfield against Hofstra during Colonial Athletic Association conference competition at Elon.',
    accent: 'vermilion',
  },
  {
    id: 'rowdy-crowd-blackout',
    catalogNo: 'CAT. 007',
    title: 'Blackout / Alma Mater',
    subtitle: 'Regional Soccer Finals — Stadium Lights Out',
    category: 'editorial',
    categoryLabel: 'Editorial & Doc',
    year: '2018',
    location: 'Orlando, FL',
    publication: 'NSPA 2018 Portfolio · Photo of the Year Honoree',
    medium: 'Fujifilm X-T2 · 35mm Prime, Low Light',
    src: '/photos/rowdy-crowd-blackout.jpg',
    aspect: 'landscape',
    story:
      'When stadium floodlights cut out during the Girls Varsity Soccer Regional Finals, the student section raised phone flashlights and sang the Alma Mater in the dark. Suzannah Evans laughs at the center of the glow.',
    accent: 'yellow',
    printId: 'print-blackout',
  },
  {
    id: 'violet-dusk-bus',
    catalogNo: 'CAT. 008',
    title: 'Ultraviolet Transit',
    subtitle: 'Introducing Me — Experimental Color Shift',
    category: '35mm-film',
    categoryLabel: '35mm Film',
    year: '2025',
    location: 'Florida',
    publication: 'Introducing Me Zine · @loco__',
    medium: '35mm Experimental Emulsion · Home C-41',
    src: '/photos/violet-dusk-bus.jpg',
    aspect: 'portrait',
    story:
      'Palm silhouettes and framed vehicle glass against a deep magenta-violet twilight sky. Explores chromatic distortion between chemical film processing and digital scanning.',
    accent: 'magenta',
    printId: 'print-violet',
  },
  {
    id: 'caa-mens-tennis',
    catalogNo: 'CAT. 009',
    title: 'Kyle Frankel vs. JMU',
    subtitle: 'CAA Men’s Tennis · Scholar-Athlete of the Year',
    category: 'sports-caa',
    categoryLabel: 'Sports & CAA',
    year: '2021',
    location: 'Jimmy Powell Tennis Center, Elon, NC',
    publication: 'Elon University Athletics / CAA',
    medium: 'Digital Telephoto · Courtside',
    src: '/photos/caa-mens-tennis.jpg',
    aspect: 'landscape',
    story:
      'CAA Male Scholar-Athlete of the Year Kyle Frankel locks eyes on an incoming ball during Elon’s conference clash against James Madison University.',
    accent: 'cyan',
  },
  {
    id: 'ash-and-roses',
    catalogNo: 'CAT. 010',
    title: 'Ash & Roses',
    subtitle: 'Valentine’s Day Meets Ash Wednesday',
    category: 'editorial',
    categoryLabel: 'Editorial & Doc',
    year: '2018',
    location: 'Winter Park, FL',
    publication: 'NSPA 2018 Photojournalist of the Year Portfolio',
    medium: 'Fujifilm X-T2 · Shallow Depth Portrait',
    src: '/photos/ash-and-roses.jpg',
    aspect: 'portrait',
    story:
      'In 2018, Valentine’s Day and Ash Wednesday fell on the same morning. Olivia Miller smiles behind a blur of warm roses with an ash cross on her forehead—love and reverence in a single frame.',
    accent: 'vermilion',
  },
  {
    id: 'sweeney-todd-stage',
    catalogNo: 'CAT. 011',
    title: 'Sweeney Todd — Dress Rehearsal',
    subtitle: 'McCrary Theatre · Elon Musical Theater',
    category: 'stage',
    categoryLabel: 'Stage & Theatre',
    year: '2018',
    location: 'Elon, NC',
    publication: 'Elon News Network',
    medium: 'Digital · Stage Lighting Study',
    src: '/photos/sweeney-todd-stage.jpg',
    aspect: 'landscape',
    story:
      'Alec Michael Ryan and the Elon musical theater ensemble freeze under cutting amber and white stage beams during first dress rehearsal of Stephen Sondheim’s Sweeney Todd.',
    accent: 'yellow',
  },
  {
    id: 'elon-football-sideline',
    catalogNo: 'CAT. 012',
    title: 'Coach Tony Trisciani — Homecoming',
    subtitle: 'Elon Phoenix Football vs. Rhode Island',
    category: 'sports-caa',
    categoryLabel: 'Sports & CAA',
    year: '2018',
    location: 'Rhodes Stadium, Elon, NC',
    publication: 'Elon News Network',
    medium: 'Digital Telephoto · Sideline Press',
    src: '/photos/elon-football-sideline.jpg',
    aspect: 'landscape',
    story:
      'Framed between crimson jerseys on the Rhodes Stadium sideline, Tony Trisciani calls defensive adjustments during Homecoming weekend—featured in Elon News Network’s head coach profile.',
    accent: 'vermilion',
  },
  {
    id: 'cyan-sphere-reflection',
    catalogNo: 'CAT. 013',
    title: 'Inverted Geodesic',
    subtitle: 'Introducing Me — 35mm Water & Lines',
    category: '35mm-film',
    categoryLabel: '35mm Film',
    year: '2025',
    location: 'Orlando, FL',
    publication: 'Introducing Me Zine · Dirty Little Library',
    medium: '35mm Color Film · Self-Processed C-41',
    src: '/photos/cyan-sphere-reflection.jpg',
    aspect: 'portrait',
    story:
      'Still water doubles the horizon in teal and burnt orange, framed by dark organic foliage. Part of Liam’s ongoing "lines & water" analog study.',
    accent: 'cyan',
  },
  {
    id: 'infrared-palm',
    catalogNo: 'CAT. 014',
    title: 'Crimson Palm Study',
    subtitle: 'Introducing Me — Experimental 35mm',
    category: '35mm-film',
    categoryLabel: '35mm Film',
    year: '2025',
    location: 'Florida',
    publication: 'Introducing Me Zine · @loco__',
    medium: '35mm Experimental Film · Home C-41',
    src: '/photos/infrared-palm.jpg',
    aspect: 'landscape',
    story:
      'A blazing vermilion-orange palm burst cuts against pale blue sky—pushing analog color chemistry straight into Pop Art territory.',
    accent: 'vermilion',
    printId: 'print-palm',
  },
]

export const PRINT_EDITIONS: PrintEdition[] = [
  {
    id: 'print-irma',
    catalogNo: 'ED. 001',
    workId: 'come-at-me-irma',
    title: 'Come at Me, Irma',
    subtitle: 'Winter Park, FL · 2017',
    src: '/photos/come-at-me-irma.jpg',
    type: 'limited',
    typeLabel: 'Signed Limited Edition',
    editionText: 'EDITION OF 25 · SIGNED & NUMBERED',
    remaining: 9,
    totalEdition: 25,
    paperSpec: 'Hahnemühle Photo Rag 308gsm · Archival Pigment',
    accent: 'vermilion',
    sizes: [
      { id: '11x14', label: '11 × 14"', dimensions: '11 × 14 in (1" border)', price: 145 },
      { id: '16x20', label: '16 × 20"', dimensions: '16 × 20 in (1.5" border)', price: 260 },
      { id: '24x36', label: '24 × 36"', dimensions: '24 × 36 in (Gallery Scale)', price: 490 },
    ],
    description:
      'Museum-grade archival pigment print from the NSPA 2nd Place Photojournalist of the Year portfolio. Includes blind-embossed studio chop mark and Certificate of Authenticity.',
  },
  {
    id: 'print-trichrome',
    catalogNo: 'ED. 002',
    workId: 'trichrome-boulevard',
    title: 'Trichrome Boulevard',
    subtitle: '35mm C-41 Analog Series · 2025',
    src: '/photos/trichrome-boulevard.jpg',
    type: 'limited',
    typeLabel: 'Signed Limited Edition',
    editionText: 'EDITION OF 15 · SIGNED & NUMBERED',
    remaining: 4,
    totalEdition: 15,
    paperSpec: 'Canson Platine Fibre Rag 310gsm · Lustre Archival',
    accent: 'cyan',
    sizes: [
      { id: '8x12', label: '8 × 12"', dimensions: '8 × 12 in (35mm ratio)', price: 110 },
      { id: '12x18', label: '12 × 18"', dimensions: '12 × 18 in (35mm ratio)', price: 210 },
      { id: '20x30', label: '20 × 30"', dimensions: '20 × 30 in (Exhibition)', price: 390 },
    ],
    description:
      'Hand-developed 35mm C-41 scan printed on satin-lustre baryta paper to preserve electric cyan highlights and deep chromatic saturation.',
  },
  {
    id: 'print-oberon',
    catalogNo: 'ED. 003',
    workId: 'oberon-aisle',
    title: 'Oberon',
    subtitle: 'Stage Chiaroscuro · 2018',
    src: '/photos/oberon-aisle.jpg',
    type: 'limited',
    typeLabel: 'Signed Limited Edition',
    editionText: 'EDITION OF 20 · SIGNED & NUMBERED',
    remaining: 11,
    totalEdition: 20,
    paperSpec: 'Hahnemühle Photo Rag Ultra Smooth 305gsm',
    accent: 'magenta',
    sizes: [
      { id: '8x12', label: '8 × 12"', dimensions: '8 × 12 in (1" border)', price: 120 },
      { id: '16x24', label: '16 × 24"', dimensions: '16 × 24 in (1.5" border)', price: 280 },
      { id: '24x36', label: '24 × 36"', dimensions: '24 × 36 in (Museum Scale)', price: 520 },
    ],
    description:
      'Velvety archival D-max blacks and razor-sharp backlit highlights. Signed in archival graphite on verso.',
  },
  {
    id: 'print-fly',
    catalogNo: 'ED. 004',
    workId: '100-yard-fly',
    title: '100 Yard Fly',
    subtitle: 'District Final · Orlando, FL',
    src: '/photos/100-yard-fly.jpg',
    type: 'open',
    typeLabel: 'Open Studio Edition',
    editionText: 'OPEN EDITION · STUDIO STAMPED',
    remaining: 99,
    paperSpec: 'Moab Entrada Rag Bright 300gsm',
    accent: 'cyan',
    sizes: [
      { id: '11x14', label: '11 × 14"', dimensions: '11 × 14 in', price: 95 },
      { id: '16x20', label: '16 × 20"', dimensions: '16 × 20 in', price: 175 },
      { id: '24x36', label: '24 × 36"', dimensions: '24 × 36 in', price: 340 },
    ],
    description:
      'Explosive athletic freeze-frame in luminous pool cyan. Crisp geometric lane lines make this a standout large-format wall piece.',
  },
  {
    id: 'print-lighthouse',
    catalogNo: 'ED. 005',
    workId: 'turquoise-lighthouse',
    title: 'Coastline Beacon',
    subtitle: '35mm C-41 Film · 2025',
    src: '/photos/turquoise-lighthouse.jpg',
    type: 'open',
    typeLabel: 'Open Studio Edition',
    editionText: 'OPEN EDITION · STUDIO STAMPED',
    remaining: 99,
    paperSpec: 'Hahnemühle Photo Rag 308gsm',
    accent: 'yellow',
    sizes: [
      { id: '8x12', label: '8 × 12"', dimensions: '8 × 12 in', price: 85 },
      { id: '12x18', label: '12 × 18"', dimensions: '12 × 18 in', price: 155 },
      { id: '18x27', label: '18 × 27"', dimensions: '18 × 27 in', price: 295 },
    ],
    description:
      'Exposed, home-developed in C-41 chemistry, and scanned by Liam O’Connor. Preserves natural 35mm grain and turquoise coastal palette.',
  },
  {
    id: 'print-violet',
    catalogNo: 'ED. 006',
    workId: 'violet-dusk-bus',
    title: 'Ultraviolet Transit',
    subtitle: 'Experimental 35mm · 2025',
    src: '/photos/violet-dusk-bus.jpg',
    type: 'limited',
    typeLabel: 'Signed Limited Edition',
    editionText: 'EDITION OF 15 · SIGNED & NUMBERED',
    remaining: 6,
    totalEdition: 15,
    paperSpec: 'Canson Baryta Photographique II 310gsm',
    accent: 'magenta',
    sizes: [
      { id: '8x12', label: '8 × 12"', dimensions: '8 × 12 in', price: 115 },
      { id: '12x18', label: '12 × 18"', dimensions: '12 × 18 in', price: 215 },
      { id: '20x30', label: '20 × 30"', dimensions: '20 × 30 in', price: 410 },
    ],
    description:
      'Saturated magenta-violet sky and stark architectural window lines. A bold Factory-era pop color print.',
  },
  {
    id: 'print-blackout',
    catalogNo: 'ED. 007',
    workId: 'rowdy-crowd-blackout',
    title: 'Blackout / Alma Mater',
    subtitle: 'NSPA Honoree · 2018',
    src: '/photos/rowdy-crowd-blackout.jpg',
    type: 'open',
    typeLabel: 'Open Studio Edition',
    editionText: 'OPEN EDITION · STUDIO STAMPED',
    remaining: 99,
    paperSpec: 'Hahnemühle Photo Rag 308gsm',
    accent: 'yellow',
    sizes: [
      { id: '11x14', label: '11 × 14"', dimensions: '11 × 14 in', price: 95 },
      { id: '16x20', label: '16 × 20"', dimensions: '16 × 20 in', price: 175 },
    ],
    description:
      'Documentary night-crowd study illuminated solely by raised phone flashlights during a regional stadium blackout.',
  },
  {
    id: 'zine-introducing-me',
    catalogNo: 'OBJ. 008',
    title: 'Introducing Me — 35mm Zine',
    subtitle: '8-Panel Folded Edition · Dirty Little Library',
    src: '/photos/introducing-me-zine.jpg',
    type: 'zine',
    typeLabel: 'Artist Zine & Object',
    editionText: 'FIRST PRINTING · HAND-FOLDED & SIGNED',
    remaining: 18,
    totalEdition: 50,
    paperSpec: 'US Letter Uncoated 120lb Archival Matte · Full Color',
    accent: 'yellow',
    sizes: [
      { id: 'zine-single', label: 'Signed Zine', dimensions: '8-Panel US Letter Folded', price: 24 },
      { id: 'zine-collector', label: 'Zine + 5×7" Proof', dimensions: 'Signed Zine + Darkroom 5×7" Print', price: 58 },
    ],
    description:
      'Highlights from Liam’s return to analog—over 80 rolls of 35mm film exposed, C-41 developed, and scanned by hand in 10 months. Originally published with Dirty Little Library.',
  },
]

export const FRAME_SURCHARGE: Record<FrameOption, { label: string; add: number; desc: string }> = {
  unframed: {
    label: 'Unframed Print',
    add: 0,
    desc: 'Rolled or flat-packed in archival glassine & rigid mailer',
  },
  'black-gallery': {
    label: 'Gallery Black Frame',
    add: 120,
    desc: 'Solid matte-black hardwood, 4-ply acid-free museum mat, UV acrylic',
  },
  'natural-maple': {
    label: 'Natural Maple Frame',
    add: 135,
    desc: 'Satin clear-coated maple, 4-ply cotton rag mat, UV museum glazing',
  },
}

export const CREDENTIALS = [
  {
    year: '2025–26',
    title: 'Dirty Little Library — "Introducing Me"',
    role: 'Featured 35mm Film Zine Artist',
    detail: '80+ rolls exposed, home C-41 developed & scanned',
  },
  {
    year: '2018–22',
    title: 'Elon University Athletics & CAA',
    role: 'Credentialed Sports Photographer',
    detail: 'Colonial Athletic Association Men’s Soccer, Tennis, Football & Championships',
  },
  {
    year: '2018–22',
    title: 'Elon News Network',
    role: 'Staff Photographer',
    detail: 'Editorial features, live stage productions, Convocation & campus news',
  },
  {
    year: '2019',
    title: 'SPJ Region 2 Mark of Excellence Awards',
    role: 'Regional Finalist — Feature Photography',
    detail: 'Society of Professional Journalists · "Students tailgate at Elon"',
  },
  {
    year: '2018',
    title: 'NSPA National Photojournalist of the Year',
    role: '2nd Place Nationally + Photo of the Year Honoree',
    detail: 'National Scholastic Press Association · Trinity Preparatory School Chi Rho',
  },
]

export const DISCIPLINES = [
  {
    num: '01',
    title: 'Editorial & Photojournalism',
    accent: 'cyan' as const,
    rate: 'From $650 / Half-Day',
    summary:
      'Story-first documentary photography for magazines, newspapers, institutional profiles, and cultural features.',
    deliverables: [
      'Same-day wire or 48-hour full editorial edit',
      'Digital or 35mm C-41 analog capture',
      'Full press & archival captioning metadata',
    ],
  },
  {
    num: '02',
    title: 'Sports & Athletics (CAA / NCAA)',
    accent: 'vermilion' as const,
    rate: 'From $500 / Match or Event',
    summary:
      'Fast-twitch sidelines, tournament championships, athlete portraits, and season campaign visuals built on CAA & NCAA press experience.',
    deliverables: [
      'Live halftime selects for social/SID desks',
      'Peak-action telephoto & environmental frames',
      'Full conference/team media licensing',
    ],
  },
  {
    num: '03',
    title: '35mm Film & Commercial Campaigns',
    accent: 'yellow' as const,
    rate: 'From $1,200 / Production',
    summary:
      'Tactile, Warhol-sharp commercial imagery for hospitality, wine & culinary (Napa Valley), fashion, and independent brands.',
    deliverables: [
      'Custom 35mm film stocks developed in-house (C-41)',
      'Hybrid analog + high-res digital delivery',
      'Art direction, lookbooks & print-ready masters',
    ],
  },
  {
    num: '04',
    title: 'Stage, Theatre & Live Nightlife',
    accent: 'magenta' as const,
    rate: 'From $550 / Performance',
    summary:
      'Dramatic low-light chiaroscuro for theatrical dress rehearsals, concerts, festivals, and behind-the-scenes documentation.',
    deliverables: [
      'Silent-shutter performance & dress rehearsal coverage',
      'Key art & marquee poster frames',
      'Backstage candid portraits',
    ],
  },
]
