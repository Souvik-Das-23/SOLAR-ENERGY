// SOLAR ENERGY — Curated Data for Real Solar Retail Store

export const NAV_LINKS = [
  { name: 'Home', href: 'home' },
  { name: 'Shop All', href: 'shop' },
  { name: 'Solar Panels', href: 'panels', category: 'Solar Panels' },
  { name: 'Inverters', href: 'inverters', category: 'Solar Inverters' },
  { name: 'Batteries', href: 'batteries', category: 'Solar Batteries' },
  { name: 'Accessories', href: 'accessories', category: 'Solar Accessories' },
  { name: 'Contact', href: 'contact' },
]

export const POPULAR_BRANDS = [
  {
    name: 'Tata Power Solar',
    tier: 'Tier-1 DCR & Non-DCR',
    specialty: 'Mono PERC & TOPCon Modules',
    badge: 'Govt. Approved'
  },
  {
    name: 'Waaree Energies',
    tier: 'Bifacial Specialist',
    specialty: 'Dual-Glass 550W+ Modules',
    badge: 'ALMM Listed'
  },
  {
    name: 'Luminous',
    tier: 'Smart Inverter Leader',
    specialty: 'Solar Hybrid PCUs & Tubular Banks',
    badge: 'Popular Choice'
  },
  {
    name: 'UTL Solar',
    tier: 'rMPPT Technology',
    specialty: 'Off-Grid & Hybrid Inverters',
    badge: 'High Yield'
  },
  {
    name: 'Microtek Solar',
    tier: 'Power Protection',
    specialty: 'Pure Sine Wave Inverters',
    badge: 'Reliable'
  },
  {
    name: 'Havells Solar',
    tier: 'Grid-Tied Systems',
    specialty: 'Three-Phase On-Grid Solutions',
    badge: 'Industrial Grade'
  }
]

export const CATEGORIES = [
  {
    id: 'panels',
    title: 'Solar Panels',
    categoryName: 'Solar Panels',
    subtitle: 'Mono PERC, Bifacial & N-Type TOPCon',
    description: 'High-efficiency Tier-1 solar modules from 400W to 600W with 25-30 year linear warranty.',
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=85',
    itemCount: '24+ Models in Stock'
  },
  {
    id: 'inverters',
    title: 'Solar Inverters',
    categoryName: 'Solar Inverters',
    subtitle: 'Hybrid, On-Grid & Pure Sine Wave',
    description: 'High-conversion MPPT inverters with smart WiFi telemetry, net-metering and zero grid lag.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=85',
    itemCount: '18+ Models in Stock'
  },
  {
    id: 'batteries',
    title: 'Solar Batteries',
    categoryName: 'Solar Batteries',
    subtitle: 'Modular LiFePO4 & Solar Tubular',
    description: 'Long-life energy storage systems engineered for continuous night backup and blackout defense.',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=85',
    itemCount: '12+ Models in Stock'
  },
  {
    id: 'kits',
    title: 'Complete Solar Kits',
    categoryName: 'Solar Kits',
    subtitle: 'Pre-Engineered 1kW to 10kW Packages',
    description: 'Ready-to-install rooftop bundles complete with panels, inverter, mounting rails and DC switchgear.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=85',
    itemCount: '8+ Turnkey Kits'
  },
  {
    id: 'accessories',
    title: 'Solar Accessories',
    categoryName: 'Solar Accessories',
    subtitle: 'DC Cables, MC4, SPDs & Mounting',
    description: 'TUV-certified 4mm²/6mm² solar cables, IP68 connectors, lightning arresters and aluminum railings.',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=85',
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
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1000&q=85',
    savings: '₹9,800 monthly savings'
  },
  {
    id: 2,
    title: '5kW Residential Net-Metering System',
    location: 'Kochi, Kerala',
    panels: '10x 550W Bifacial Dual-Glass',
    inverter: '5kW On-Grid String Inverter',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=85',
    savings: '100% net-zero daytime power'
  },
  {
    id: 3,
    title: '12kW Villa Installation + Storage',
    location: 'Alibaug, Maharashtra',
    panels: '22x 545W Half-Cut Modules',
    inverter: '15kWh Lithium Energy Bank',
    image: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1000&q=85',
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
    quote: "As an electrical contractor installing rooftop solar across Pune, SOLAR ENERGY is our preferred distributor. Reliable ALMM paperwork, GST invoices, and authentic Waaree and Luminous hardware every single time.",
    author: "Prashant G. Kulkarni",
    location: "Kothrud, Pune",
    system: "Registered Commercial Installer",
    verified: true
  },
  {
    id: 3,
    quote: "Our daytime cooling and production loads are virtually zero from the grid now. Electricity bills dropped from ₹14,000 to the fixed meter charge.",
    author: "Meenakshi Sundaram",
    location: "Coimbatore, Tamil Nadu",
    system: "10kW Rooftop Array + Storage",
    verified: true
  }
]
