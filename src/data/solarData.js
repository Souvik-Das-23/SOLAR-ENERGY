// SOLAR ENERGY — Core Data Models & Constants

export const NAV_LINKS = [
  { name: 'Home', href: 'home' },
  { name: 'Shop All', href: 'shop' },
  { name: 'Solar Panels', href: 'shop', category: 'Solar Panels' },
  { name: 'Inverters', href: 'shop', category: 'Solar Inverters' },
  { name: 'Batteries', href: 'shop', category: 'Solar Batteries' },
  { name: 'Accessories', href: 'shop', category: 'Solar Accessories' },
  { name: 'Contact', href: 'contact' }
]

export const POPULAR_BRANDS = [
  {
    id: 'tata',
    name: 'Tata Power Solar',
    tier: 'Tier-1 DCR Indian Manufacturer',
    specialty: 'Mono PERC, Bifacial & Solar Roof Kits',
    warranty: '25-Year Linear Warranty',
    stats: '1.5GW+ Installed Pan-India'
  },
  {
    id: 'waaree',
    name: 'Waaree Energies',
    tier: 'India Largest Solar Module Manufacturer',
    specialty: 'N-Type TOPCon & Bifacial Glass-Glass',
    warranty: '30-Year Performance Warranty',
    stats: '12GW+ Global Manufacturing'
  },
  {
    id: 'luminous',
    name: 'Luminous Solar',
    tier: 'Leading Indian Power Electronics Brand',
    specialty: 'Hybrid Sine Wave Inverters & LiFePO4',
    warranty: 'Smart Inbuilt MPPT Telemetry',
    stats: 'Over 30M Indian Households'
  },
  {
    id: 'utl',
    name: 'UTL Solar',
    tier: 'Pioneer in rMPPT Solar Technology',
    specialty: 'Gamma+ Inverters & Poly/Mono Modules',
    warranty: 'Govt Subsidy Approved',
    stats: '25+ Years Solar Innovation'
  },
  {
    id: 'microtek',
    name: 'Microtek Solar',
    tier: 'Trusted Power Brand in India',
    specialty: 'High-Efficiency Grid-Tied Inverters',
    warranty: 'BIS & MNRE Approved',
    stats: 'Nationwide Service Network'
  },
  {
    id: 'havells',
    name: 'Havells Enviro',
    tier: 'Premium Consumer Electrical Giant',
    specialty: 'IP65 Solar Inverters & Rooftop Kits',
    warranty: '10-Year Comprehensive Warranty',
    stats: '500+ Cities Network'
  }
]

export const CATEGORIES = [
  {
    id: 'panels',
    title: 'Solar Panels',
    categoryName: 'Solar Panels',
    subtitle: 'Mono PERC, Bifacial & N-Type TOPCon',
    description: 'High-efficiency Tier-1 solar modules from 400W to 600W with 25-30 year linear warranty.',
    image: 'https://images.pexels.com/photos/4254130/pexels-photo-4254130.jpeg?auto=compress&cs=tinysrgb&w=800',
    itemCount: '24+ Models in Stock'
  },
  {
    id: 'inverters',
    title: 'Solar Inverters',
    categoryName: 'Solar Inverters',
    subtitle: 'Hybrid, On-Grid & Pure Sine Wave',
    description: 'High-conversion MPPT inverters with smart WiFi telemetry, net-metering and zero grid lag.',
    image: 'https://images.pexels.com/photos/4254153/pexels-photo-4254153.jpeg?auto=compress&cs=tinysrgb&w=800',
    itemCount: '18+ Models in Stock'
  },
  {
    id: 'batteries',
    title: 'Solar Batteries',
    categoryName: 'Solar Batteries',
    subtitle: 'Modular LiFePO4 & Solar Tubular',
    description: 'Long-life energy storage systems engineered for continuous night backup and blackout defense.',
    image: 'https://images.pexels.com/photos/4254157/pexels-photo-4254157.jpeg?auto=compress&cs=tinysrgb&w=800',
    itemCount: '12+ Models in Stock'
  },
  {
    id: 'kits',
    title: 'Complete Solar Kits',
    categoryName: 'Solar Kits',
    subtitle: 'Pre-Engineered 1kW to 10kW Packages',
    description: 'Ready-to-install rooftop bundles complete with panels, inverter, mounting rails and DC switchgear.',
    image: 'https://images.pexels.com/photos/4254131/pexels-photo-4254131.jpeg?auto=compress&cs=tinysrgb&w=800',
    itemCount: '8+ Turnkey Kits'
  },
  {
    id: 'accessories',
    title: 'Solar Accessories',
    categoryName: 'Solar Accessories',
    subtitle: 'DC Cables, MC4, SPDs & Mounting',
    description: 'TUV-certified 4mm²/6mm² solar cables, IP68 connectors, lightning arresters and aluminum railings.',
    image: 'https://images.pexels.com/photos/4254148/pexels-photo-4254148.jpeg?auto=compress&cs=tinysrgb&w=800',
    itemCount: '35+ Components'
  }
]

export const WHY_CHOOSE_US = [
  {
    id: 'almm',
    title: '100% ALMM & BIS Certified',
    description: 'Every panel and inverter is listed in MNRE Approved List of Models and Manufacturers for direct PM Surya Ghar subsidy approval.'
  },
  {
    id: 'delivery',
    title: 'Free Pan-India Transit with Insurance',
    description: 'Hydraulic tailgate logistics and heavy pallet packing ensuring zero micro-fractures in solar glass during transit.'
  },
  {
    id: 'warranty',
    title: '25-30 Year Linear Warranty',
    description: 'Direct manufacturer performance guarantees with nationwide authorized service engineer network.'
  },
  {
    id: 'engineering',
    title: 'Technical Sizing & Engineering Support',
    description: 'Experienced solar system engineers help calculate irradiance, azimuth, inverter string sizing and shadow analysis.'
  }
]

export const REAL_INSTALLATIONS = [
  {
    id: 1,
    title: '8.5kW Rooftop Array',
    location: 'Indiranagar, Bengaluru',
    panels: '16x 545W Mono PERC',
    inverter: '10kW Hybrid Inverter',
    image: 'https://images.pexels.com/photos/9810141/pexels-photo-9810141.jpeg?auto=compress&cs=tinysrgb&w=1000',
    savings: '₹9,800 monthly savings'
  },
  {
    id: 2,
    title: '5kW Residential Net-Metering System',
    location: 'Kochi, Kerala',
    panels: '10x 550W Bifacial Dual-Glass',
    inverter: '5kW On-Grid String Inverter',
    image: 'https://images.pexels.com/photos/4254140/pexels-photo-4254140.jpeg?auto=compress&cs=tinysrgb&w=1000',
    savings: '100% net-zero daytime power'
  },
  {
    id: 3,
    title: '12kW Villa Installation + Storage',
    location: 'Alibaug, Maharashtra',
    panels: '22x 545W Half-Cut Modules',
    inverter: '15kWh Lithium Energy Bank',
    image: 'https://images.pexels.com/photos/4254138/pexels-photo-4254138.jpeg?auto=compress&cs=tinysrgb&w=1000',
    savings: 'Zero blackout disruption'
  }
]

export const TESTIMONIALS = [
  {
    id: 1,
    quote: "Ordered 12 panels of Tata Power Solar 545W and a 5kW hybrid inverter. The crating was pristine, delivery arrived in 4 days in Bengaluru, and BESCOM net metering approval went through without a hitch.",
    author: "Karthik R. Swaminathan",
    location: "HSR Layout, Bengaluru",
    system: "6.5kW Residential Rooftop System",
    verified: true
  },
  {
    id: 2,
    quote: "Got the ₹78,000 PM Surya Ghar subsidy directly in my bank account. Waaree bifacial panels generate 24 units/day on our terrace even on hazy afternoons in Pune. Extremely pleased.",
    author: "Dr. Ananya Deshmukh",
    location: "Aundh, Pune",
    system: "5kW Rooftop Terrace Array",
    verified: true
  },
  {
    id: 3,
    quote: "Installed a 10kW commercial rooftop system on our clinic in Jaipur. Electricity bill dropped from ₹24,000 to ₹1,800 per month. The hardware build quality is phenomenal.",
    author: "Dr. Vikramaditya Rathore",
    location: "C-Scheme, Jaipur",
    system: "10kW Commercial Net-Metered Setup",
    verified: true
  }
]

export const SOLUTIONS = [
  {
    id: 'homes',
    title: 'Solar for Homes',
    subtitle: 'Residential Terrace Power',
    tagline: 'Silent, clean rooftop solar generation for independent living.',
    image: 'https://images.pexels.com/photos/9875414/pexels-photo-9875414.jpeg?auto=compress&cs=tinysrgb&w=1200'
  },
  {
    id: 'businesses',
    title: 'Solar for Businesses',
    subtitle: 'Commercial Terrace Systems',
    tagline: 'High-yield commercial rooftop solar arrays offsetting peak tariff costs.',
    image: 'https://images.pexels.com/photos/12530460/pexels-photo-12530460.jpeg?auto=compress&cs=tinysrgb&w=1200'
  }
]

