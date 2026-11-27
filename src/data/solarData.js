// SOLAR ENERGY — Curated Data & Content for Phase 01

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Shop', href: '#products' },
  { name: 'Solutions', href: '#solutions' },
  { name: 'About', href: '#statement' },
  { name: 'Contact', href: '#footer' },
]

export const CATEGORIES = [
  {
    id: 'panels',
    title: 'Solar Panels',
    subtitle: 'N-Type TOPCon & Bifacial',
    description: 'High-density monocrystalline cells engineered for maximum irradiance capture even in diffuse daylight.',
    image: 'https://images.unsplash.com/photo-1508873696983-2df5293cb395?auto=format&fit=crop&w=1000&q=85',
    link: '#products'
  },
  {
    id: 'inverters',
    title: 'Solar Inverters',
    subtitle: 'Hybrid & Smart Micro-Inverters',
    description: 'Ultra-efficient pure sine wave conversion with integrated AI power flow optimization and zero-latency switching.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=85',
    link: '#products'
  },
  {
    id: 'batteries',
    title: 'Solar Batteries',
    subtitle: 'Modular LiFePO4 Storage',
    description: 'High-voltage lithium iron phosphate energy banks offering 10,000+ cycle longevity and seamless blackout protection.',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1000&q=85',
    link: '#products'
  },
  {
    id: 'kits',
    title: 'Complete Solar Kits',
    subtitle: 'Pre-Engineered Turnkey Systems',
    description: 'End-to-end synchronized hardware packages including smart rapid shutdown, racking hardware, and monitoring hub.',
    image: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1000&q=85',
    link: '#products'
  }
]

export const FEATURED_PRODUCTS = [
  {
    id: 'helios-black-580',
    name: 'Helios Obsidian 580W',
    category: 'Solar Panel',
    specs: '580W N-Type Bifacial | 22.8% Efficiency | All-Black Glass-Glass',
    priceINR: 28499,
    formattedPrice: '₹28,499',
    tag: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=900&q=85',
    badge: '30-Year Warranty'
  },
  {
    id: 'apex-hybrid-10k',
    name: 'Apex Hybrid 10kW Inverter',
    category: 'Solar Inverter',
    specs: '10kW Three-Phase | 98.6% Efficiency | Dual MPPT & Smart Arc-Fault',
    priceINR: 142000,
    formattedPrice: '₹1,42,000',
    tag: 'Flagship',
    image: 'https://images.unsplash.com/photo-1558441719-f24ec4cf7450?auto=format&fit=crop&w=900&q=85',
    badge: 'IP66 Rated'
  },
  {
    id: 'voltpack-15h',
    name: 'VoltPack Pro 15kWh Storage',
    category: 'Solar Battery',
    specs: '15kWh Usable Capacity | LiFePO4 Cobalt-Free | 100% Depth of Discharge',
    priceINR: 325000,
    formattedPrice: '₹3,25,000',
    tag: 'New Release',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=85',
    badge: '10,000 Cycles'
  },
  {
    id: 'solarkit-architectural-8',
    name: 'Estate Signature 8.5kW Kit',
    category: 'Complete Kit',
    specs: '8.5kW Array + 10kW Hybrid Inverter + Smart Gateway + Mounting Rail',
    priceINR: 489000,
    formattedPrice: '₹4,89,000',
    tag: 'Turnkey Package',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=85',
    badge: 'Pre-Commissioned'
  }
]

export const IMPACT_STATS = [
  {
    id: 'clean-energy',
    metric: '18.4M+',
    unit: 'kWh',
    title: 'Clean energy for tomorrow',
    caption: 'Clean, zero-emission electricity generated across residential and architectural installations.'
  },
  {
    id: 'lower-bills',
    metric: '88%',
    unit: 'Average',
    title: 'Lower electricity bills',
    caption: 'Reduction in grid energy reliance achieved through synchronized generation and storage management.'
  },
  {
    id: 'sustainable-living',
    metric: '32,500',
    unit: 'Metric Tons',
    title: 'Sustainable living',
    caption: 'Verified CO₂ equivalent emissions eliminated over 10-year operating baseline.'
  }
]

export const SOLUTIONS = [
  {
    id: 'residential',
    title: 'Solar for Homes',
    subtitle: 'Residential Architecture',
    tagline: 'Quiet Independence. Masterfully Designed.',
    description: 'Bespoke rooftop integrations engineered to match the pitch, geometry, and aesthetic tone of modern architectural dwellings while delivering uninterrupted self-sustaining power.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    features: [
      'Invisible conduit routing and flush-mount rail systems',
      'Whisper-quiet hybrid inverter operation under 25dB',
      'Whole-home backup during storm or grid outage'
    ]
  },
  {
    id: 'commercial',
    title: 'Solar for Businesses',
    subtitle: 'Commercial & Industrial',
    tagline: 'Operational Resilience. Capital Efficiency.',
    description: 'High-yield commercial solar arrays engineered for corporate headquarters, manufacturing facilities, and hospitality developments with immediate ROI and ESG compliance.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
    features: [
      'Accelerated depreciation and tax credit optimization',
      'Real-time industrial IoT monitoring and remote diagnostics',
      'Multi-megawatt scalable architecture with demand charge shaving'
    ]
  }
]

export const TESTIMONIALS = [
  {
    id: 1,
    quote: "The visual integration on our standing-seam zinc roof is seamless. It doesn't look like an afterthought bolted on — it looks like part of the architect's original vision.",
    author: "Ar. Vikramaditya Singhania",
    title: "Principal Architect, Studio Vistas",
    location: "Alibaug Villa Project",
    system: "14.2kW Obsidian Array + 20kWh Storage"
  },
  {
    id: 2,
    quote: "Our daytime cooling and production loads are virtually zero from the grid now. The transition during unexpected grid fluctuations is undetectable.",
    author: "Radhika K. Pillai",
    title: "Chief Operations Officer, Lumina BioTech",
    location: "Bengaluru Tech Park",
    system: "120kW Commercial Rooftop Array"
  },
  {
    id: 3,
    quote: "From initial irradiation modeling to first power, SOLAR ENERGY delivered with surgical precision. The tactile quality of the hardware matches the clean energy data in the app.",
    author: "David M. Vance",
    title: "Founder, EcoEstate Developments",
    location: "Nilgiris Mountain Retreat",
    system: "8.5kW Signature Kit"
  }
]
