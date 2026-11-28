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
    'https://images.pexels.com/photos/4254151/pexels-photo-4254151.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254152/pexels-photo-4254152.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254141/pexels-photo-4254141.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254143/pexels-photo-4254143.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ],
  batteries: [
    'https://images.pexels.com/photos/4254153/pexels-photo-4254153.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254159/pexels-photo-4254159.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254160/pexels-photo-4254160.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254164/pexels-photo-4254164.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ],
  kits: [
    'https://images.pexels.com/photos/9875414/pexels-photo-9875414.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254131/pexels-photo-4254131.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254134/pexels-photo-4254134.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254138/pexels-photo-4254138.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ],
  accessories: [
    'https://images.pexels.com/photos/4254148/pexels-photo-4254148.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254165/pexels-photo-4254165.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254166/pexels-photo-4254166.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4254167/pexels-photo-4254167.jpeg?auto=compress&cs=tinysrgb&w=1200'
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

  const gallery = [product.image, ...(GALLERY_IMAGES[catKey] || GALLERY_IMAGES.panels)]
  // De-duplicate gallery images
  const uniqueGallery = Array.from(new Set(gallery)).slice(0, 5)

  return {
    ...product,
    gallery: uniqueGallery,
    overview:
      product.description ||
      'Engineered for maximum thermodynamic yield under intense tropical solar irradiance. Designed with anti-reflective glass and PID-resistant cells for long-term residential and commercial reliability.',
    keyFeatures: [
      'Multi-busbar half-cut cell geometry diminishing internal series resistance',
      'Anti-PID (Potential Induced Degradation) certified encapsulants',
      'Exceptional performance under diffuse low-light conditions and morning haze',
      'Heavy-duty anodized aluminum frame rated for 5400 Pa mechanical snow/wind load',
      'IP68 sealed weatherproof junction box with bypass diodes'
    ],
    benefits: [
      'Substantially reduce electricity tariff bills by up to 90% via DISCOM net metering',
      'Full compliance with PM Surya Ghar Muft Bijli Yojana rooftop direct subsidy',
      'Zero greenhouse emissions, offsetting up to 4.2 tons of carbon annually',
      'Increase property valuation with modern architectural clean energy infrastructure'
    ],
    specifications: [
      { label: 'Rated Power Output (Pmax)', value: product.wattage || '545W' },
      { label: 'Module Efficiency', value: product.specs?.match(/(\d+\.?\d*%\s*Efficiency)/i)?.[1] || '21.4%' },
      { label: 'Cell Technology', value: 'N-Type / Mono PERC 16BB Half-Cut' },
      { label: 'Operating Temperature', value: '-40°C to +85°C' },
      { label: 'Temperature Coefficient (Pmax)', value: '-0.30% / °C' },
      { label: 'Dimensions (L × W × H)', value: '2278 × 1134 × 35 mm' },
      { label: 'Weight', value: '27.5 kg' },
      { label: 'Maximum System Voltage', value: '1500V DC (IEC)' },
      { label: 'Junction Box', value: 'IP68 Rated, 3 Bypass Diodes' },
      { label: 'Front Glass', value: '3.2 mm Anti-Reflective Tempered Solar Glass' },
      { label: 'Frame Material', value: 'Anodized Aluminum Alloy (Corrosion Resistant)' },
      { label: 'Mechanical Load Capacity', value: 'Front: 5400 Pa / Rear: 2400 Pa' },
      { label: 'Certifications', value: 'BIS, IEC 61215, IEC 61730, ALMM Listed, CE, ISO 9001' }
    ],
    warrantyInfo: {
      productWarranty: '12-Year Workmanship Warranty',
      performanceWarranty: '25-30 Year Linear Output Warranty',
      firstYearDegradation: 'Max 1.0%',
      annualDegradation: 'Max 0.45% per year up to year 30',
      compliance: 'Eligible for direct state DISCOM net-metering & MNRE National Portal subsidies.'
    },
    wattageOptions: ['400W', '450W', '545W', '550W', '600W'],
    variants: [
      'Standard Obsidian Frame',
      'Silver Anodized Alloy',
      'All-Black Architectural Edition',
      'Dual-Glass Bifacial'
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'Karthik R. Swaminathan',
        location: 'HSR Layout, Bengaluru',
        system: '6.5kW Residential Rooftop System',
        rating: 5,
        date: '2 weeks ago',
        title: 'Exceptional solar generation on terrace',
        comment:
          'Installed these solar panels on our terrace in Bengaluru. Generation has been consistently above 26 units daily on sunny afternoons. Packaging was pristine with zero micro-fractures in the glass.'
      },
      {
        id: 'rev-2',
        author: 'Dr. Ananya Deshmukh',
        location: 'Aundh, Pune',
        system: '5kW Rooftop Terrace Array',
        rating: 5,
        date: '1 month ago',
        title: 'PM Surya Ghar subsidy approved without hassle',
        comment:
          'The ALMM listing was verified immediately by our local DISCOM engineer. We received the ₹78,000 national subsidy credited in our account within 2 weeks of commissioning.'
      },
      {
        id: 'rev-3',
        author: 'Vikramaditya Rathore',
        location: 'C-Scheme, Jaipur',
        system: '10kW Commercial Net-Metered Setup',
        rating: 5,
        date: '2 months ago',
        title: 'High temperature tolerance in peak Rajasthan heat',
        comment:
          'Even during May when ambient temperatures exceed 44°C, the low thermal coefficient of these modules keeps power generation steady without degradation.'
      }
    ]
  }
}
