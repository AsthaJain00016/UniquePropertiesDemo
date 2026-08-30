export interface Project {
  id: string;
  name: string;
  location: string;
  type: string;
  price: string;
  status: string;
  image: string;
  gallery: string[];
  beds: string;
  configs: string[];
  area: string;
  overview: string;
  amenities: string[];
  locationAdvantages: { label: string; value: string }[];
  specifications: { label: string; value: string }[];
}

export const projects: Project[] = [
  {
    id: 'the-grand-residences',
    name: 'The Grand Residences',
    location: 'Baner, Pune',
    type: 'Luxury Apartments',
    price: '₹1.45 Cr onwards',
    status: 'Booking Open',
    image:
      'https://images.pexels.com/photos/36298689/pexels-photo-36298689.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [
      'https://images.pexels.com/photos/36298689/pexels-photo-36298689.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/7546323/pexels-photo-7546323.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/8142046/pexels-photo-8142046.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/6585757/pexels-photo-6585757.jpeg?auto=compress&cs=tinysrgb&w=1600',
    ],
    beds: '3 & 4 BHK',
    configs: ['3 BHK — 1850 sq.ft.', '4 BHK — 2400 sq.ft.'],
    area: '1850–2400 sq.ft.',
    overview:
      'Set against the backdrop of Baner, The Grand Residences brings together generous proportions, natural light and a restrained material palette to create homes that feel both grounded and expansive.',
    amenities: [
      'Rooftop infinity pool',
      'Landscaped sky gardens',
      'Double-height clubhouse',
      'Private theatre',
      'EV charging bays',
      'Concierge desk',
    ],
    locationAdvantages: [
      { label: 'Baner Main Road', value: '2 min' },
      { label: 'Balewadi High Street', value: '7 min' },
      { label: 'Hinjewadi IT Park', value: '20 min' },
      { label: 'Pune University', value: '15 min' },
    ],
    specifications: [
      { label: 'Structure', value: 'RCC framed, seismic-resistant' },
      { label: 'Ceiling height', value: '11 ft clear' },
      { label: 'Flooring', value: 'Italian marble living, engineered wood bedrooms' },
      { label: 'Kitchen', value: 'Modular with quartz countertop' },
    ],
  },
  {
    id: 'urban-heights',
    name: 'Urban Heights',
    location: 'Wakad, Pune',
    type: 'Premium Residences',
    price: '₹92 L onwards',
    status: 'Under Construction',
    image:
      'https://images.pexels.com/photos/38772545/pexels-photo-38772545.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [
      'https://images.pexels.com/photos/38772545/pexels-photo-38772545.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/7031879/pexels-photo-7031879.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/8135505/pexels-photo-8135505.jpeg?auto=compress&cs=tinysrgb&w=1600',
    ],
    beds: '2 & 3 BHK',
    configs: ['2 BHK — 1250 sq.ft.', '3 BHK — 1650 sq.ft.'],
    area: '1250–1650 sq.ft.',
    overview:
      'Urban Heights is designed for modern households that value connectivity without compromise. Thoughtful layouts, generous balconies and a vibrant street-level landscape define the experience.',
    amenities: [
      'Central landscape plaza',
      'Co-working lounge',
      'Fitness studio',
      'Multipurpose court',
      'Kids adventure zone',
      'Amphitheatre',
    ],
    locationAdvantages: [
      { label: 'Wakad Junction', value: '5 min' },
      { label: 'Hinjewadi Phase 1', value: '12 min' },
      { label: 'Pune-Mumbai Expressway', value: '10 min' },
      { label: 'Akurdi Railway', value: '15 min' },
    ],
    specifications: [
      { label: 'Structure', value: 'RCC framed, seismic-resistant' },
      { label: 'Ceiling height', value: '10 ft clear' },
      { label: 'Flooring', value: 'Vitrified tiles throughout' },
      { label: 'Kitchen', value: 'Modular with granite countertop' },
    ],
  },
  {
    id: 'the-avenue',
    name: 'The Avenue',
    location: 'Hinjewadi, Pune',
    type: 'Modern Family Homes',
    price: '₹68 L onwards',
    status: 'New Launch',
    image:
      'https://images.pexels.com/photos/31656168/pexels-photo-31656168.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [
      'https://images.pexels.com/photos/31656168/pexels-photo-31656168.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/7174113/pexels-photo-7174113.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/7533852/pexels-photo-7533852.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/27164969/pexels-photo-27164969.jpeg?auto=compress&cs=tinysrgb&w=1600',
    ],
    beds: '2 & 3 BHK',
    configs: ['2 BHK — 1100 sq.ft.', '3 BHK — 1450 sq.ft.'],
    area: '1100–1450 sq.ft.',
    overview:
      'Located in the heart of Hinjewadi, The Avenue is built around the rhythm of family life — open greens, secure play areas and homes engineered for light, air and longevity.',
    amenities: [
      'Central park with jogging track',
      'Clubhouse with banqueting',
      'Swimming pool with deck',
      'Indoor games room',
      'CCTV-monitored perimeter',
      'Visitor parking plaza',
    ],
    locationAdvantages: [
      { label: 'Hinjewadi Phase 1', value: '6 min' },
      { label: 'Phase 2 & 3', value: '12 min' },
      { label: 'Talegaon MIDC', value: '25 min' },
      { label: 'Bhumkar Chowk', value: '4 min' },
    ],
    specifications: [
      { label: 'Structure', value: 'RCC framed, seismic-resistant' },
      { label: 'Ceiling height', value: '10 ft clear' },
      { label: 'Flooring', value: 'Premium vitrified tiles' },
      { label: 'Kitchen', value: 'Modular with stainless steel sink' },
    ],
  },
  {
    id: 'the-meridian',
    name: 'The Meridian',
    location: 'Kharadi, Pune',
    type: 'Sky Residences',
    price: '₹1.2 Cr onwards',
    status: 'Booking Open',
    image:
      'https://images.pexels.com/photos/16110999/pexels-photo-16110999.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [
      'https://images.pexels.com/photos/16110999/pexels-photo-16110999.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/33529500/pexels-photo-33529500.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/26556326/pexels-photo-26556326.jpeg?auto=compress&cs=tinysrgb&w=1600',
    ],
    beds: '3 & 4 BHK',
    configs: ['3 BHK — 1750 sq.ft.', '4 BHK — 2250 sq.ft.'],
    area: '1750–2250 sq.ft.',
    overview:
      'Rising above Kharadi, The Meridian pairs elevated living with panoramic skyline views. A quiet, considered tower for those who read the city from above.',
    amenities: [
      'Sky lounge on 30th floor',
      'Rooftop observatory deck',
      'Private elevator lobbies',
      'Temperature-controlled pool',
      'Library & reading room',
      'Business centre',
    ],
    locationAdvantages: [
      { label: 'EON IT Park', value: '5 min' },
      { label: 'World Trade Center', value: '8 min' },
      { label: 'Pune Airport', value: '20 min' },
      { label: 'Koregaon Park', value: '18 min' },
    ],
    specifications: [
      { label: 'Structure', value: 'RCC framed, seismic-resistant' },
      { label: 'Ceiling height', value: '11.5 ft clear' },
      { label: 'Flooring', value: 'Imported marble living, wood bedrooms' },
      { label: 'Kitchen', value: 'Modular with sintered stone top' },
    ],
  },
];

export interface PropertyListing {
  id: string;
  name: string;
  location: string;
  type: string;
  budget: string;
  beds: string;
  image: string;
}

export const propertyListings: PropertyListing[] = [
  {
    id: 'l1',
    name: 'Baner Skyline Apartment',
    location: 'Baner',
    type: 'Apartment',
    budget: '₹1 Cr - ₹1.5 Cr',
    beds: '3 BHK',
    image:
      'https://images.pexels.com/photos/1693946/pexels-photo-1693946.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'l2',
    name: 'Wakad Family Residence',
    location: 'Wakad',
    type: 'Apartment',
    budget: '₹75 L - ₹1 Cr',
    beds: '2 BHK',
    image:
      'https://images.pexels.com/photos/2771935/pexels-photo-2771935.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'l3',
    name: 'Hinjewadi Parkside Home',
    location: 'Hinjewadi',
    type: 'Apartment',
    budget: '₹50 L - ₹75 L',
    beds: '2 BHK',
    image:
      'https://images.pexels.com/photos/31656167/pexels-photo-31656167.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'l4',
    name: 'Kharadi Tower Residence',
    location: 'Kharadi',
    type: 'Apartment',
    budget: '₹1 Cr - ₹1.5 Cr',
    beds: '3 BHK',
    image:
      'https://images.pexels.com/photos/4174988/pexels-photo-4174988.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'l5',
    name: 'Viman Nagar City Flat',
    location: 'Viman Nagar',
    type: 'Apartment',
    budget: '₹75 L - ₹1 Cr',
    beds: '2 BHK',
    image:
      'https://images.pexels.com/photos/4424414/pexels-photo-4424414.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'l6',
    name: 'Kothrud Garden Villa',
    location: 'Kothrud',
    type: 'Villa',
    budget: '₹1.5 Cr+',
    beds: '4 BHK',
    image:
      'https://images.pexels.com/photos/19263207/pexels-photo-19263207.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'l7',
    name: 'Hadapsar Riverside Home',
    location: 'Hadapsar',
    type: 'Apartment',
    budget: '₹50 L - ₹75 L',
    beds: '3 BHK',
    image:
      'https://images.pexels.com/photos/5186362/pexels-photo-5186362.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'l8',
    name: 'Baner Hillside Penthouse',
    location: 'Baner',
    type: 'Penthouse',
    budget: '₹1.5 Cr+',
    beds: '4 BHK',
    image:
      'https://images.pexels.com/photos/30526168/pexels-photo-30526168.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
];

export const locations = [
  'Baner',
  'Wakad',
  'Hinjewadi',
  'Kharadi',
  'Viman Nagar',
  'Kothrud',
  'Hadapsar',
] as const;

export const propertyTypes = ['Apartment', 'Villa', 'Penthouse', 'Plot', 'Row House'] as const;

export const budgetRanges = [
  'Below ₹50 L',
  '₹50 L - ₹75 L',
  '₹75 L - ₹1 Cr',
  '₹1 Cr - ₹1.5 Cr',
  '₹1.5 Cr+',
] as const;

export const bedroomOptions = ['1 BHK', '2 BHK', '3 BHK', '4 BHK', '4+ BHK'] as const;

export interface PuneLocation {
  name: string;
  blurb: string;
  top: string;
  left: string;
}

export const puneLocations: PuneLocation[] = [
  { name: 'Baner', blurb: 'Premium residential belt with retail & dining', top: '38%', left: '30%' },
  { name: 'Wakad', blurb: 'Fast-growing hub near the Expressway', top: '30%', left: '20%' },
  { name: 'Hinjewadi', blurb: "Pune's largest IT corridor", top: '44%', left: '12%' },
  { name: 'Kharadi', blurb: 'Global tech parks & riverfront living', top: '55%', left: '62%' },
  { name: 'Viman Nagar', blurb: 'Airport-adjacent, well-connected core', top: '48%', left: '70%' },
  { name: 'Kothrud', blurb: 'Established, leafy west-Pune locale', top: '62%', left: '40%' },
  { name: 'Hadapsar', blurb: 'Affordable, fast-appreciating east side', top: '72%', left: '58%' },
];

export interface WhyItem {
  number: string;
  title: string;
  body: string;
}

export const whyItems: WhyItem[] = [
  {
    number: '01',
    title: 'Local Expertise',
    body: "Deep understanding of Pune's evolving residential and investment landscape.",
  },
  {
    number: '02',
    title: 'Curated Opportunities',
    body: 'We focus on properties that offer quality, location and long-term potential.',
  },
  {
    number: '03',
    title: 'Transparent Guidance',
    body: 'Clear communication and straightforward property assistance.',
  },
  {
    number: '04',
    title: 'Personal Approach',
    body: 'Every buyer has different goals. Our approach begins by understanding yours.',
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  project: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'The team understood exactly what we were looking for — a quiet, well-connected home for our family. Every step was transparent and unhurried.',
    name: 'Aditi & Rohan Sharma',
    project: 'The Grand Residences, Baner',
  },
  {
    quote:
      'I was new to Pune and unsure where to invest. Their local knowledge helped me choose a property that has already appreciated meaningfully.',
    name: 'Karan Mehta',
    project: 'Urban Heights, Wakad',
  },
  {
    quote:
      'From the first site visit to handover, the process felt personal and professional. I never felt pressured — only well informed.',
    name: 'Sneha Deshpande',
    project: 'The Avenue, Hinjewadi',
  },
];

export const instagramImages = [
  'https://images.pexels.com/photos/16110999/pexels-photo-16110999.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.pexels.com/photos/38772545/pexels-photo-38772545.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.pexels.com/photos/8142046/pexels-photo-8142046.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.pexels.com/photos/12903905/pexels-photo-12903905.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.pexels.com/photos/7546323/pexels-photo-7546323.jpeg?auto=compress&cs=tinysrgb&w=900',
];

export const stats = [
  { value: '10+', label: 'Projects & Opportunities' },
  { value: '100+', label: 'Happy Clients' },
  { value: '5+', label: 'Years of Market Experience' },
];

export const contact = {
  phone: '+91 98765 43210',
  phoneRaw: '919876543210',
  email: 'hello@uniqueproperties.in',
  instagram: 'https://instagram.com/unique_property__',
  instagramHandle: '@unique_property__',
  city: 'Pune, Maharashtra',
};

export const heroImages = {
  main:
    'https://images.pexels.com/photos/36298689/pexels-photo-36298689.jpeg?auto=compress&cs=tinysrgb&w=1920',
  about:
    'https://images.pexels.com/photos/39214892/pexels-photo-39214892.jpeg?auto=compress&cs=tinysrgb&w=1200',
  cta:
    'https://images.pexels.com/photos/30526168/pexels-photo-30526168.jpeg?auto=compress&cs=tinysrgb&w=1920',
};
