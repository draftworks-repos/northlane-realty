export type ListingMode = 'buy' | 'rent';
export type PropertyType = 'Apartment' | 'Villa' | 'Commercial' | 'Plot';

export interface Property {
  id: string;
  slug: string;
  title: string;
  mode: ListingMode;
  type: PropertyType;
  price: number; // INR total for buy, monthly rent for rent
  location: string;
  city: string;
  bedrooms: number; // 0 for commercial / plot
  bathrooms: number;
  areaSqFt: number;
  parking: number;
  facing: string;
  status: string;
  possession: string;
  yearBuilt: number;
  featured: boolean;
  summary: string;
  description: string;
  image: string;
  gallery: string[];
  amenities: string[];
}

export interface PropertyTypeCard {
  type: PropertyType;
  title: string;
  caption: string;
  image: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ClientStory {
  id: string;
  initials: string;
  name: string;
  context: string;
  rating: number;
  quote: string;
  image: string;
  label: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SampleFact {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface TeamMember {
  initials: string;
  name: string;
  role: string;
  focus: string;
}

export const ASSETS = {
  hero_main: 'https://images.pexels.com/photos/8134750/pexels-photo-8134750.jpeg?auto=compress&cs=tinysrgb&w=2400',
  property_1: 'https://images.pexels.com/photos/19694712/pexels-photo-19694712.jpeg?auto=compress&cs=tinysrgb&w=1600',
  property_2: 'https://images.pexels.com/photos/8134747/pexels-photo-8134747.jpeg?auto=compress&cs=tinysrgb&w=1600',
  property_3: 'https://images.pexels.com/photos/17861191/pexels-photo-17861191.jpeg?auto=compress&cs=tinysrgb&w=1600',
  property_4: 'https://images.pexels.com/photos/39846269/pexels-photo-39846269.jpeg?auto=compress&cs=tinysrgb&w=1600',
  property_5: 'https://images.pexels.com/photos/37736542/pexels-photo-37736542.jpeg?auto=compress&cs=tinysrgb&w=1600',
  property_6: 'https://images.pexels.com/photos/30278097/pexels-photo-30278097.jpeg?auto=compress&cs=tinysrgb&w=1600',
  property_7: 'https://images.pexels.com/photos/24807128/pexels-photo-24807128.jpeg?auto=compress&cs=tinysrgb&w=1600',
  property_8: 'https://images.pexels.com/photos/13203190/pexels-photo-13203190.jpeg?auto=compress&cs=tinysrgb&w=1600',
  property_9: 'https://images.pexels.com/photos/36175906/pexels-photo-36175906.jpeg?auto=compress&cs=tinysrgb&w=1600',
  inside_1: 'https://images.pexels.com/photos/36030607/pexels-photo-36030607.jpeg?auto=compress&cs=tinysrgb&w=1600',
  inside_2: 'https://images.pexels.com/photos/36777858/pexels-photo-36777858.jpeg?auto=compress&cs=tinysrgb&w=1600',
  inside_3: 'https://images.pexels.com/photos/36906952/pexels-photo-36906952.jpeg?auto=compress&cs=tinysrgb&w=1600',
  inside_4: 'https://images.pexels.com/photos/29305006/pexels-photo-29305006.jpeg?auto=compress&cs=tinysrgb&w=1600',
  inside_5: 'https://images.pexels.com/photos/35018347/pexels-photo-35018347.jpeg?auto=compress&cs=tinysrgb&w=1600',
  inside_6: 'https://images.pexels.com/photos/19836801/pexels-photo-19836801.jpeg?auto=compress&cs=tinysrgb&w=1600',
  type_apartment: 'https://images.pexels.com/photos/37339932/pexels-photo-37339932.jpeg?auto=compress&cs=tinysrgb&w=1600',
  type_villa: 'https://images.pexels.com/photos/35361414/pexels-photo-35361414.jpeg?auto=compress&cs=tinysrgb&w=1600',
  type_commercial: 'https://images.pexels.com/photos/11176809/pexels-photo-11176809.jpeg?auto=compress&cs=tinysrgb&w=1600',
  type_plot: 'https://images.pexels.com/photos/11288629/pexels-photo-11288629.jpeg?auto=compress&cs=tinysrgb&w=1600',
  team_photo: 'https://images.pexels.com/photos/4427627/pexels-photo-4427627.jpeg?auto=compress&cs=tinysrgb&w=1600',
  story_1: 'https://images.pexels.com/photos/7587880/pexels-photo-7587880.jpeg?auto=compress&cs=tinysrgb&w=1600',
  story_2: 'https://images.pexels.com/photos/33752181/pexels-photo-33752181.jpeg?auto=compress&cs=tinysrgb&w=1600',
  story_3: 'https://images.pexels.com/photos/8134821/pexels-photo-8134821.jpeg?auto=compress&cs=tinysrgb&w=1600',
  about_wide: 'https://images.pexels.com/photos/9078655/pexels-photo-9078655.jpeg?auto=compress&cs=tinysrgb&w=2400',
  sell_bg: 'https://images.pexels.com/photos/12437961/pexels-photo-12437961.jpeg?auto=compress&cs=tinysrgb&w=2400',
} as const;

export const PROPERTIES: Property[] = [
  // BUY (6 featured listings)
  {
    id: 'nl-101',
    slug: 'cedar-courtyard-villa',
    title: 'Cedar Courtyard Villa',
    mode: 'buy',
    type: 'Villa',
    price: 38500000,
    location: 'Whitefield',
    city: 'Bengaluru',
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 3420,
    parking: 2,
    facing: 'East',
    status: 'Ready to move',
    possession: 'Immediate',
    yearBuilt: 2024,
    featured: true,
    summary: 'Corner four-bedroom villa with a shaded lawn and sunlit double-height lounge.',
    description:
      'Set inside a quiet, tree-lined gated enclave in Whitefield, Cedar Courtyard Villa pairs clean contemporary proportions with easy indoor-outdoor living. Floor-to-ceiling glazing brings morning light into the living and dining bays, while a private terrace upstairs opens onto mature greenery. Designed for families seeking space without losing proximity to schools and transit corridors.',
    image: ASSETS.property_1,
    gallery: [ASSETS.property_1, ASSETS.inside_1, ASSETS.inside_2, ASSETS.inside_3],
    amenities: [
      'Private garden lawn',
      'Covered two-car garage',
      'Solar water heating',
      'Clubhouse and lap pool',
      '24-hour gated security',
      'EV charging point',
      'Rainwater harvesting',
      'Utility and staff room',
    ],
  },
  {
    id: 'nl-102',
    slug: 'banyan-park-residence',
    title: 'Banyan Park Residence',
    mode: 'buy',
    type: 'Apartment',
    price: 19200000,
    location: 'Indiranagar',
    city: 'Bengaluru',
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 1960,
    parking: 2,
    facing: 'North',
    status: 'Ready to move',
    possession: 'Immediate',
    yearBuilt: 2023,
    featured: true,
    summary: 'Low-density three-bedroom home steps from cafés, parks, and the metro.',
    description:
      'Occupying the entire north wing of a boutique six-floor building, Banyan Park Residence offers cross-ventilated living rooms, wide teak-framed balconies, and quiet bedrooms tucked away from the street. Kitchen cabinetry and wardrobes are finished in muted warm oak, giving buyers a calm move-in-ready home in the heart of Indiranagar.',
    image: ASSETS.property_2,
    gallery: [ASSETS.property_2, ASSETS.inside_6, ASSETS.inside_5, ASSETS.inside_1],
    amenities: [
      'Private lift lobby',
      'Full power backup',
      'Two reserved car parks',
      'Rooftop resident lounge',
      'Modular kitchen included',
      'Video door intercom',
      'Dedicated store room',
      'Walkable metro access',
    ],
  },
  {
    id: 'nl-103',
    slug: 'harbour-view-terrace-home',
    title: 'Harbour View Terrace Home',
    mode: 'buy',
    type: 'Villa',
    price: 46000000,
    location: 'Sadashivanagar',
    city: 'Bengaluru',
    bedrooms: 5,
    bathrooms: 5,
    areaSqFt: 4180,
    parking: 3,
    facing: 'North-East',
    status: 'Resale',
    possession: 'Within 60 days',
    yearBuilt: 2022,
    featured: true,
    summary: 'Architectural five-bedroom residence with private plunge pool and study.',
    description:
      'Built for effortless hosting and everyday quiet, Harbour View Terrace Home features generous living spaces on the ground level, a dedicated library overlooking the courtyard, and five en-suite bedrooms across two upper floors. Natural limestone flooring and deep overhangs keep the interiors cool throughout the year.',
    image: ASSETS.property_3,
    gallery: [ASSETS.property_3, ASSETS.inside_6, ASSETS.inside_2, ASSETS.inside_3],
    amenities: [
      'Private plunge pool',
      'Home office suite',
      'Internal passenger lift',
      'Three covered parking bays',
      'Landscaped rooftop terrace',
      'Smart climate zoning',
      'Separate staff quarters',
      'Perimeter CCTV security',
    ],
  },
  {
    id: 'nl-104',
    slug: 'meadowline-garden-flat',
    title: 'Meadowline Garden Flat',
    mode: 'buy',
    type: 'Apartment',
    price: 13800000,
    location: 'Koramangala',
    city: 'Bengaluru',
    bedrooms: 2,
    bathrooms: 2,
    areaSqFt: 1410,
    parking: 1,
    facing: 'East',
    status: 'Ready to move',
    possession: 'Immediate',
    yearBuilt: 2024,
    featured: true,
    summary: 'Bright two-bedroom apartment opening onto a landscaped podium walkway.',
    description:
      'Ideal for first-time buyers or small households, Meadowline Garden Flat makes thoughtful use of every square foot. A generous living room opens to a sit-out balcony overlooking landscaped lawns, while both bedrooms include deep fitted wardrobes and natural daylight throughout the morning.',
    image: ASSETS.property_4,
    gallery: [ASSETS.property_4, ASSETS.inside_3, ASSETS.inside_5, ASSETS.inside_2],
    amenities: [
      'Landscaped podium park',
      'Fitness studio and yoga room',
      'Visitor parking zone',
      'Children’s play lawn',
      'Intercom and access control',
      'Backup generator',
      'Piped gas connection',
      'Covered bicycle bay',
    ],
  },
  {
    id: 'nl-105',
    slug: 'lavelle-corner-office-suite',
    title: 'Lavelle Corner Office Suite',
    mode: 'buy',
    type: 'Commercial',
    price: 29500000,
    location: 'Lavelle Road',
    city: 'Bengaluru',
    bedrooms: 0,
    bathrooms: 2,
    areaSqFt: 2240,
    parking: 3,
    facing: 'West',
    status: 'Ready to fit out',
    possession: 'Immediate',
    yearBuilt: 2023,
    featured: true,
    summary: 'Column-free corner commercial suite suited for studios, law, or advisory teams.',
    description:
      'Located on the fourth floor of a Grade-A commercial address off Lavelle Road, this sunlit corner floor plate offers two walls of double-glazed windows, high acoustic insulation, and direct basement lift access. Ideal for owner-occupiers or investors targeting steady commercial yields.',
    image: ASSETS.property_5,
    gallery: [ASSETS.property_5, ASSETS.type_commercial, ASSETS.inside_1, ASSETS.inside_6],
    amenities: [
      'Grade-A reception lobby',
      '100% DG power backup',
      'Central chilled-water AC',
      'Three basement car bays',
      'High-speed fiber ducts',
      'Fire sprinkler compliance',
      '24-hour building access',
      'Common terrace café',
    ],
  },
  {
    id: 'nl-106',
    slug: 'northridge-estate-plot',
    title: 'Northridge Estate Plot',
    mode: 'buy',
    type: 'Plot',
    price: 16500000,
    location: 'Hebbal',
    city: 'Bengaluru',
    bedrooms: 0,
    bathrooms: 0,
    areaSqFt: 3200,
    parking: 0,
    facing: 'East',
    status: 'Clear title',
    possession: 'Immediate registration',
    yearBuilt: 2025,
    featured: true,
    summary: 'Level corner residential plot inside an approved gated layout near Hebbal Lake.',
    description:
      'A well-proportioned 40×80 ft corner parcel on a 12-metre avenue road with underground electrical lines, water supply, and stormwater drainage already commissioned. Ready for custom villa construction with clear documentation prepared for legal review.',
    image: ASSETS.property_6,
    gallery: [ASSETS.property_6, ASSETS.type_plot, ASSETS.property_1, ASSETS.property_8],
    amenities: [
      '12-metre concrete roads',
      'Underground utilities',
      'Boundary wall and gate',
      'Park-facing avenue',
      'Street lighting installed',
      'Clear title documentation',
      '24-hour layout security',
      'Near airport expressway',
    ],
  },

  // RENT (6 featured listings)
  {
    id: 'nl-201',
    slug: 'willow-grove-apartment',
    title: 'Willow Grove Apartment',
    mode: 'rent',
    type: 'Apartment',
    price: 78000,
    location: 'Indiranagar',
    city: 'Bengaluru',
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 1840,
    parking: 2,
    facing: 'East',
    status: 'Semi-furnished',
    possession: 'Available now',
    yearBuilt: 2023,
    featured: true,
    summary: 'Airy three-bedroom apartment with wide balcony overlooking quiet avenue trees.',
    description:
      'Move straight into this thoughtfully maintained three-bedroom apartment in a calm pocket of Indiranagar. The kitchen comes equipped with hob, chimney, and generous pantry storage, while every bedroom features split air conditioning and built-in wardrobes. Flexible 11-month lease terms available.',
    image: ASSETS.property_7,
    gallery: [ASSETS.property_7, ASSETS.inside_2, ASSETS.inside_1, ASSETS.inside_5],
    amenities: [
      'Semi-furnished interiors',
      'Split AC in all bedrooms',
      'Two covered parking bays',
      'Power backup',
      'Lift with card access',
      'Resident gym',
      'On-site caretaker',
      'Pet-friendly building',
    ],
  },
  {
    id: 'nl-202',
    slug: 'glasshouse-courtyard-villa',
    title: 'Glasshouse Courtyard Villa',
    mode: 'rent',
    type: 'Villa',
    price: 165000,
    location: 'Whitefield',
    city: 'Bengaluru',
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 3250,
    parking: 2,
    facing: 'North',
    status: 'Fully furnished',
    possession: 'Available next month',
    yearBuilt: 2024,
    featured: true,
    summary: 'Turnkey four-bedroom gated villa with private garden and family lounge.',
    description:
      'Suited for relocating executives or growing families, Glasshouse Courtyard Villa arrives fully furnished with bespoke timber furniture, equipped kitchen appliances, and shaded patio seating. Located ten minutes from leading international schools and major office campuses in Whitefield.',
    image: ASSETS.property_8,
    gallery: [ASSETS.property_8, ASSETS.inside_1, ASSETS.inside_3, ASSETS.inside_6],
    amenities: [
      'Fully furnished turnkey home',
      'Private landscaped garden',
      'Clubhouse swimming pool',
      'Tennis court access',
      'Covered two-car driveway',
      'Solar water heaters',
      'Gated perimeter security',
      'Dedicated utility room',
    ],
  },
  {
    id: 'nl-203',
    slug: 'veranda-sky-loft',
    title: 'Veranda Sky Loft',
    mode: 'rent',
    type: 'Apartment',
    price: 56000,
    location: 'Koramangala',
    city: 'Bengaluru',
    bedrooms: 2,
    bathrooms: 2,
    areaSqFt: 1320,
    parking: 1,
    facing: 'West',
    status: 'Fully furnished',
    possession: 'Available now',
    yearBuilt: 2022,
    featured: true,
    summary: 'Calm upper-floor two-bedroom apartment with sunset terrace and study nook.',
    description:
      'Bright oak flooring, clean plaster walls, and a wide west-facing terrace make Veranda Sky Loft a comfortable base for couples or remote professionals. Walk to grocery stores, coffee shops, and fitness clubs within five minutes while enjoying quiet residential evenings upstairs.',
    image: ASSETS.property_9,
    gallery: [ASSETS.property_9, ASSETS.inside_5, ASSETS.inside_3, ASSETS.inside_2],
    amenities: [
      'Built-in study desk',
      'High-speed fiber ready',
      'Covered car parking',
      'Laundry alcove with washer',
      'RO drinking water system',
      'Video entry security',
      'Power backup',
      'Rooftop seating deck',
    ],
  },
  {
    id: 'nl-204',
    slug: 'hebbal-lakefront-flat',
    title: 'Hebbal Lakefront Flat',
    mode: 'rent',
    type: 'Apartment',
    price: 44000,
    location: 'Hebbal',
    city: 'Bengaluru',
    bedrooms: 2,
    bathrooms: 2,
    areaSqFt: 1260,
    parking: 1,
    facing: 'North-East',
    status: 'Semi-furnished',
    possession: 'Available now',
    yearBuilt: 2023,
    featured: true,
    summary: 'Well-lit two-bedroom residence with open lake breezes and walking trail access.',
    description:
      'Set on a high floor overlooking the green belt around Hebbal, this crisp two-bedroom apartment pairs generous room sizes with peaceful views. Quick connectivity to the airport road and outer ring corridor keeps daily commutes short.',
    image: ASSETS.inside_3,
    gallery: [ASSETS.inside_3, ASSETS.inside_2, ASSETS.property_7, ASSETS.inside_1],
    amenities: [
      'Open green-belt outlook',
      'Walking track inside campus',
      'Swimming pool and gym',
      'One reserved parking bay',
      '24-hour security desk',
      'Piped cooking gas',
      'Intercom connectivity',
      'Guest parking bays',
    ],
  },
  {
    id: 'nl-205',
    slug: 'lavelle-boutique-studio-space',
    title: 'Lavelle Boutique Studio Space',
    mode: 'rent',
    type: 'Commercial',
    price: 145000,
    location: 'Lavelle Road',
    city: 'Bengaluru',
    bedrooms: 0,
    bathrooms: 2,
    areaSqFt: 1900,
    parking: 2,
    facing: 'East',
    status: 'Warm shell fitted',
    possession: 'Immediate',
    yearBuilt: 2023,
    featured: true,
    summary: 'Fitted office floor for 18–24 desks with glass meeting room and pantry.',
    description:
      'Ready for immediate occupancy, this bright boutique office sits minutes from UB City and MG Road metro. Features a glazed boardroom for eight, open workstation floor, acoustic ceiling panels, and private washrooms. Suited for design practices, consultancies, and growing product teams.',
    image: ASSETS.type_commercial,
    gallery: [ASSETS.type_commercial, ASSETS.property_5, ASSETS.inside_6, ASSETS.inside_1],
    amenities: [
      'Eight-seat glass boardroom',
      'Dry pantry and lounge',
      'Central air conditioning',
      '100% power backup',
      'Two reserved parking bays',
      'Biometric door ready',
      'High-speed elevators',
      'Central business address',
    ],
  },
  {
    id: 'nl-206',
    slug: 'sadashivanagar-garden-villa',
    title: 'Sadashivanagar Garden Villa',
    mode: 'rent',
    type: 'Villa',
    price: 215000,
    location: 'Sadashivanagar',
    city: 'Bengaluru',
    bedrooms: 4,
    bathrooms: 5,
    areaSqFt: 3760,
    parking: 3,
    facing: 'East',
    status: 'Semi-furnished',
    possession: 'Available in 30 days',
    yearBuilt: 2021,
    featured: true,
    summary: 'Quiet standalone residence on a leafy cul-de-sac with landscaped wrap garden.',
    description:
      'Rare standalone home on a peaceful residential lane in Sadashivanagar. Generous ceiling heights, deep verandas, and a mature garden surround the living core, while a dedicated upstairs family den offers calm separation between sleeping and entertaining floors.',
    image: ASSETS.type_villa,
    gallery: [ASSETS.type_villa, ASSETS.inside_6, ASSETS.inside_2, ASSETS.property_3],
    amenities: [
      'Standalone corner plot',
      'Wrap-around private garden',
      'Three covered car parks',
      'Separate staff quarters',
      'Solar water heating',
      'Rainwater storage sump',
      'Inverter and generator',
      'Tree-lined quiet street',
    ],
  },
];

export const PROPERTY_TYPES: PropertyTypeCard[] = [
  {
    type: 'Apartment',
    title: 'Apartments',
    caption: 'Sunlit residences in well-connected neighbourhoods',
    image: ASSETS.type_apartment,
  },
  {
    type: 'Villa',
    title: 'Villas',
    caption: 'Private gardens, generous layouts, quiet enclaves',
    image: ASSETS.type_villa,
  },
  {
    type: 'Commercial',
    title: 'Commercial',
    caption: 'Boutique offices and fitted studio floors',
    image: ASSETS.type_commercial,
  },
  {
    type: 'Plot',
    title: 'Plots',
    caption: 'Clear-title land ready for custom builds',
    image: ASSETS.type_plot,
  },
];

export const HOW_WE_HELP_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Tell us your preferred neighbourhoods, layout needs, and budget. We share a concise shortlist with clear floor details and fair price context.',
  },
  {
    number: '02',
    title: 'Visit',
    description:
      'Tour shortlisted homes or offices at your pace—in person or by guided walkthrough—with straightforward notes on light, maintenance, and surroundings.',
  },
  {
    number: '03',
    title: 'Offer',
    description:
      'We help compare recent transactions, negotiate terms openly with the owner, and coordinate document verification with independent legal counsel.',
  },
  {
    number: '04',
    title: 'Handover',
    description:
      'From registration scheduling or lease drafting to meter transfers and key handover, one advisor stays with you until everything is settled.',
  },
];

export const CLIENT_STORIES: ClientStory[] = [
  {
    id: 'story-1',
    initials: 'A.K.',
    name: 'A. Kulkarni',
    context: 'Bought a 3 BHK in Indiranagar',
    rating: 5,
    quote:
      'Every viewing felt well prepared. Northlane flagged building upkeep details upfront and helped us negotiate cleanly without weeks of back and forth.',
    image: ASSETS.story_1,
    label: 'Sample review',
  },
  {
    id: 'story-2',
    initials: 'R.M.',
    name: 'R. Menon',
    context: 'Leased an office off Lavelle Road',
    rating: 5,
    quote:
      'We needed a quiet, sunlit floor for twenty people in under six weeks. Their shortlist cut straight to realistic options and handover finished right on schedule.',
    image: ASSETS.story_2,
    label: 'Sample review',
  },
  {
    id: 'story-3',
    initials: 'S.N.',
    name: 'S. Nair',
    context: 'Sold a family villa in Whitefield',
    rating: 5,
    quote:
      'Their pricing guidance matched actual buyer interest from week one. Viewings were genuinely qualified and documentation stayed calm all the way through.',
    image: ASSETS.story_3,
    label: 'Sample review',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Are the listings shown on this website live properties?',
    answer:
      'This is a presentation demo website for Northlane Realty. All property listings, sample figures, and client reviews shown here are illustrative examples to demonstrate the experience.',
  },
  {
    id: 'faq-2',
    question: 'How do I arrange a private property visit?',
    answer:
      'Click "Book a visit" in the top bar or submit an enquiry directly on any listing page. An advisor will confirm a convenient slot by phone or WhatsApp.',
  },
  {
    id: 'faq-3',
    question: 'Do you assist with home loans and legal checks?',
    answer:
      'Yes. For purchase transactions, we introduce buyers to independent property lawyers for title review and coordinate paperwork with major mortgage lenders.',
  },
  {
    id: 'faq-4',
    question: 'How is a property valuation prepared if I want to sell?',
    answer:
      'We review recent registered sales in the same micro-market, current competing inventory, floor plan quality, and building condition to share a clear indicative price band.',
  },
  {
    id: 'faq-5',
    question: 'Can you help both tenants and corporate offices find rentals?',
    answer:
      'Yes. We handle residential apartment and villa leases as well as fitted commercial suites for studios, advisories, and growing teams.',
  },
];

export const SAMPLE_FACTS: SampleFact[] = [
  {
    id: 'fact-1',
    value: 420,
    suffix: '+',
    label: 'Sample homes placed',
    detail: 'Illustrative residential and commercial transactions across key neighbourhoods.',
  },
  {
    id: 'fact-2',
    value: 14,
    suffix: ' yrs',
    label: 'Sample advisory experience',
    detail: 'Local market knowledge spanning sales, leasing, and valuation guidance.',
  },
  {
    id: 'fact-3',
    value: 96,
    suffix: '%',
    label: 'Sample client satisfaction',
    detail: 'Illustrative score reflecting clear communication and smooth handovers.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    initials: 'V.R.',
    name: 'Vikram Rao',
    role: 'Principal Advisor',
    focus: 'Residential villas & private sales',
  },
  {
    initials: 'M.S.',
    name: 'Meera Shetty',
    role: 'Head of Leasing',
    focus: 'Apartments & corporate relocations',
  },
  {
    initials: 'K.D.',
    name: 'Kabir Deshmukh',
    role: 'Commercial Specialist',
    focus: 'Fitted offices & boutique studios',
  },
  {
    initials: 'P.I.',
    name: 'Priya Iyer',
    role: 'Client Operations',
    focus: 'Documentation, legal review & handover',
  },
];

export const LOCATIONS = Array.from(new Set(PROPERTIES.map((p) => p.location))).sort();
export const ALL_PROPERTY_TYPES: PropertyType[] = ['Apartment', 'Villa', 'Commercial', 'Plot'];
