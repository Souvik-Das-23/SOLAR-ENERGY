// SOLAR ENERGY — Phase 04 Product Details Dataset & Utilities

export const GALLERY_IMAGES = {
  panels: [
    'https://images.pexels.com/photos/4254130/pexels-photo-4254130.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254133/pexels-photo-4254133.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254137/pexels-photo-4254137.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254144/pexels-photo-4254144.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254157/pexels-photo-4254157.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ],
  inverters: [
    'https://images.pexels.com/photos/4254139/pexels-photo-4254139.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254136/pexels-photo-4254136.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/2569842/pexels-photo-2569842.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ],
  batteries: [
    'https://images.pexels.com/photos/4254135/pexels-photo-4254135.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254146/pexels-photo-4254146.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ],
  kits: [
    'https://images.pexels.com/photos/9875414/pexels-photo-9875414.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254131/pexels-photo-4254131.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254134/pexels-photo-4254134.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254138/pexels-photo-4254138.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ],
  accessories: [
    'https://images.pexels.com/photos/4254132/pexels-photo-4254132.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254154/pexels-photo-4254154.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254145/pexels-photo-4254145.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254170/pexels-photo-4254170.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ]
}

export function getProductDetails(product) {
  if (!product) return null

  // Determine category key for images
  let catKey = 'panels'
  const c = product.category.toLowerCase()
  if (c.includes('inverter')) catKey = 'inverters'
  else if (c.includes('batter')) catKey = 'batteries'
  else if (c.includes('kit')) catKey = 'kits'
  else if (c.includes('accessor')) catKey = 'accessories'

  const baseGallery = GALLERY_IMAGES[catKey] || GALLERY_IMAGES.panels
  // Ensure product's primary image is first
  const gallery = [product.image, ...baseGallery.filter((img) => img !== product.image)].slice(0, 5)

  // Configuration Variants based on product type
  let variants = ['Standard Obsidian Frame', 'Architectural Anodized Silver', 'Dual-Glass Bifacial']
  let wattageOptions = ['535W', '545W', '550W']

  if (catKey === 'inverters') {
    variants = ['Single-Phase 230V', 'Three-Phase 415V Hybrid']
    wattageOptions = ['3.0kW', '5.0kW', '10.0kW']
  } else if (catKey === 'batteries') {
    variants = ['Wall-Mount Enclosure', 'Floor-Standing Rack']
    wattageOptions = ['5.12kWh', '10.2kWh', '15.36kWh']
  } else if (catKey === 'kits') {
    variants = ['On-Grid Standard', 'Hybrid Outage-Resilient + Storage']
    wattageOptions = ['3.0kW System', '5.0kW System', '10.0kW Commercial']
  } else if (catKey === 'accessories') {
    variants = ['100m Drum', '200m Drum', 'Pre-Terminated 25m']
    wattageOptions = ['Standard 4mm²', 'Heavy Duty 6mm²']
  }

  // Technical Specifications Table Data
  const technicalSpecs = [
    { label: 'Rated Power (Pmax)', value: product.wattage || '545W ±3%' },
    { label: 'Module Efficiency', value: product.specs.includes('%') ? product.specs.split('|')[1]?.trim() : '21.4% Benchmark' },
    { label: 'Cell Technology', value: 'N-Type TOPCon / Mono PERC 16BB' },
    { label: 'Operating Temperature', value: '-40°C to +85°C (NOCT 45±2°C)' },
    { label: 'Temperature Coefficient', value: '-0.30% / °C (Lowest Thermal Degradation)' },
    { label: 'Dimensions (L × W × H)', value: '2278 × 1134 × 35 mm' },
    { label: 'Weight', value: '27.4 kg' },
    { label: 'Maximum System Voltage', value: '1500V DC (IEC / UL Certified)' },
    { label: 'Front Glass Material', value: '3.2mm Low-Iron High-Transmission ARC Tempered Glass' },
    { label: 'Frame Construction', value: 'Anodized Architectural Aluminum Alloy (Black Powdercoat)' },
    { label: 'Junction Box Rating', value: 'IP68 Weatherproof with 3 Integrated Bypass Diodes' },
    { label: 'Output Cables', value: '4mm² TUV Certified Photovoltaic Cable (1200mm Length)' },
    { label: 'Connector Standard', value: 'Stäubli MC4-EVO2 Original IP68' },
    { label: 'Wind / Snow Load Capacity', value: 'Front 5400 Pa / Rear 2400 Pa' },
    { label: 'Certifications & Compliance', value: 'BIS, ALMM, IEC 61215, IEC 61730, CE, ISO 9001 / 14001' },
    { label: 'Warranty Coverage', value: product.warranty || '25-Year Linear Performance Warranty' }
  ]

  // Key Features
  const keyFeatures = [
    {
      title: 'Ultra-High Density Cell Topology',
      desc: 'Engineered with half-cut 16-busbar monocrystalline cells that dramatically reduce resistance loss and increase current yield under diffuse daylight conditions.'
    },
    {
      title: 'Tropical Thermal Stability',
      desc: 'Industry-leading -0.30%/°C temperature coefficient ensures minimum power loss when ambient temperatures surpass 42°C during Indian peak summers.'
    },
    {
      title: 'Anti-PID & Anti-LeTID Architecture',
      desc: '100% potential-induced degradation (PID) and light-and-elevated-temperature-induced degradation (LeTID) resistance verified under accelerated damp-heat testing.'
    },
    {
      title: 'DISCOM & ALMM Compliance',
      desc: 'Pre-registered under the Ministry of New and Renewable Energy (MNRE) Approved List of Models and Manufacturers for seamless net-metering approval.'
    }
  ]

  // Benefits
  const benefits = [
    {
      title: 'Significant Bill Offset',
      desc: 'Generates up to 4.8–5.2 units of clean solar electricity per installed kW each sunny day, offsetting peak grid tariff slabs.'
    },
    {
      title: 'Architectural Elegance',
      desc: 'Seamless all-black appearance with black backsheet and dark anodized rails complements contemporary modern architecture.'
    },
    {
      title: 'Zero Operating Noise',
      desc: 'Passive solid-state semiconductor operation with whisper-quiet energy generation and zero mechanical vibration.'
    },
    {
      title: 'Carbon-Neutral Impact',
      desc: 'Eliminates approximately 1.1 metric tons of coal-fired CO₂ emissions per module over a 25-year service timeline.'
    }
  ]

  // Warranty Information
  const warrantyInfo = {
    title: product.warranty || '25-Year Linear Performance Guarantee',
    productWarranty: '12-Year Comprehensive Manufacturer Hardware Warranty against defects in material and workmanship.',
    performanceWarranty: '30-Year Linear Power Output: Guaranteed minimum 98% nominal power in Year 1, with max 0.45% annual degradation from Year 2 to Year 30 (minimum 85% at Year 30).',
    replacementProtocol: 'On-site technical inspection and direct module replacement backed by authorized nationwide service depots.'
  }

  // Sample Reviews
  const reviews = [
    {
      id: 'rev-1',
      author: 'Ar. Rajeshwar K. Nair',
      location: 'Kochi, Kerala',
      system: '12.4kW Villa Rooftop',
      rating: 5,
      date: '14 October 2026',
      title: 'Architectural perfection with outstanding monsoonal yield',
      comment: 'We specified these modules on an exposed coastal villa project in Kochi. Even under overcast monsoon skies, the low-light conversion surpassed expectations. The visual line on the roof is clean and uncluttered.'
    },
    {
      id: 'rev-2',
      author: 'Sunil V. Murthy',
      location: 'Whitefield, Bengaluru',
      system: '5kW Residential Array',
      rating: 5,
      date: '28 September 2026',
      title: 'Net-metering was approved in 10 days flat',
      comment: 'Because this unit is fully ALMM approved and compliant with BESCOM norms, the DISCOM inspection went through on the first visit. Electricity bills dropped from ₹8,200 to the mandatory minimum connection fee.'
    },
    {
      id: 'rev-3',
      author: 'Deepika S. Chauhan',
      location: 'Gurugram, Haryana',
      system: '8.5kW Hybrid System',
      rating: 4,
      date: '12 August 2026',
      title: 'Excellent thermal performance during extreme 44°C summer',
      comment: 'Our older rooftop system would drastically dip when heatwaves hit 42°C. These new TOPCon units held their power output remarkably well. Packing and wooden crating were top quality.'
    }
  ]

  return {
    ...product,
    gallery,
    variants,
    wattageOptions,
    technicalSpecs,
    keyFeatures,
    benefits,
    warrantyInfo,
    reviews
  }
}
