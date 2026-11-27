# SOLAR ENERGY — Indian Solar Retail E-Commerce Platform

> **Power Your Home with Solar.**  
> Real, professional Indian solar panel retail e-commerce platform.  
> **All rights reserved to Anabhay Ventures.**

---

## ☀️ Overview & Brand Identity

**SOLAR ENERGY** is a light-themed, high-conversion retail e-commerce platform designed specifically for the Indian rooftop solar market. Engineered to look and feel like an active, authoritative direct-to-consumer store, it offers homeowners, businesses, and EPC installers access to Tier-1 photovoltaic panels, hybrid inverters, lithium battery banks, and turnkey residential solar systems.

### 🎨 Light Theme Color Palette
- **Primary Background**: `#FFFFFF` (Crisp, clean white canvas)
- **Secondary Background**: `#F8F9F6` (Soft subtle warmth for sections and cards)
- **Primary Green**: `#245B45` (Trustworthy, organic solar energy brand green)
- **Accent Yellow**: `#E8B94B` (Warm sun gold for highlights, badges, and discounts)
- **Text Primary**: `#252A27` (High-contrast charcoal for readability)
- **Text Secondary**: `#737A74` (Muted slate for specifications and metadata)
- **Borders & Dividers**: `#E8EBE7` (Thin, subtle framing)

---

## 🏗️ Platform Architecture & Features

### 1. Shop-First Sticky Navigation (`Navbar.jsx`)
- Top alert banner highlighting the **PM Surya Ghar: Muft Bijli Yojana** (Up to ₹78,000 direct subsidy) and national toll-free support (`1800-209-7652`).
- Brand solar logo emblem with wordmark.
- Category shortcuts: `Home`, `Shop All`, `Solar Panels`, `Inverters`, `Batteries`, `Accessories`, `Contact`.
- Quick catalog search, customer account dashboard trigger, and animated shopping bag counter badge.
- Mobile slide-down drawer with full category routing.

### 2. High-Conversion Retail Homepage
- **Hero Section**: Residential rooftop solar installation photograph in bright sunlight with headline *"Power Your Home with Solar."*, subhead *"Explore reliable solar panels, inverters and complete energy solutions."*, *"Shop Solar Products"* CTA, and trust indicators (ALMM Listed, 25-Yr Warranty, PM Surya Ghar Ready).
- **Popular Indian Solar Brands**: Official partner showcase for *Tata Power Solar*, *Waaree*, *Luminous*, *UTL Solar*, *Microtek*, and *Havells*.
- **Featured Product Categories**: 5-column grid covering *Solar Panels*, *Solar Inverters*, *Solar Batteries*, *Turnkey Kits*, and *Structure & Cabling*.
- **Best-Selling Products**: 4-column responsive product card grid with high-res product photos, wattages, INR prices, discount tags, and 1-click cart addition.
- **Special Offers & PM Surya Ghar Subsidy**: Dedicated calculation banner for 1kW, 2kW, and 3kW+ rooftop arrays with net-metering compliance.
- **Real Installation Gallery**: Real residential rooftop solar installations across Indian homes (Bengaluru, Ahmedabad, Pune, Jaipur, Hyderabad).
- **Why Shop With Us**: 4 customer assurance pillars (ALMM certified hardware, 25-year warranty, safe pan-India crated logistics, and net-metering dispatch assistance).
- **Customer Reviews**: Verified customer feedback with star ratings and location tags.

### 3. Complete E-Commerce Shop (`#shop`)
- **Category Filtering**: Filter by category, brand (*Tata Power*, *Waaree*, *Luminous*, *UTL*), price tier in INR, wattage tiers (under 500W to commercial 3500W+), and stock availability.
- **Multi-Mode Views**: Toggle between 3-column / 4-column Grid View and Horizontal List View.
- **Interactive Quick View Modal**: Isolated product inspection with specs, stock tags, and quantity selectors.
- **Sorting Options**: Featured, Price: Low to High, Price: High to Low, Newest, and Customer Rating.

### 4. Interactive Product Details Page (`#product/:id`)
- **Product Gallery**: High-definition zoom frame with cursor magnification and 5 photographic angles.
- **Dynamic Configuration**: Wattage options, cell architecture (TOPCon, Mono PERC, Bifacial), quantity modifiers, and interactive wishlist.
- **Technical Specification Matrix**: Rated power, module efficiency, cell type, thermal coefficient, dimensions, weight, mechanical load capacity, and BIS/ALMM certification.
- **Customer Reviews**: Dynamic review submission form with instant review posting into local React state.
- **Related Hardware**: 4 complementary products dynamically suggested by brand/category.

### 5. Shopping Bag & Mini Cart (`#cart`)
- **Persistent State**: Full React Context cart with `localStorage` persistence.
- **Slide-In Mini Cart Drawer**: Slide-over drawer with instant subtotal and quick-checkout access.
- **Full Cart Page**: Hardware manifest, quantity controls, voucher codes (`SOLAR5`, `SOLAR10`), and tax/freight calculation breakdown.

### 6. Checkout & Order Experience (`#checkout`, `#confirmation`, `#account`)
- **Checkout Page**: Rooftop site delivery coordinates, DISCOM net-metering application details (CA number, board selection), and subsidy claim toggle.
- **Order Confirmation Page**: Unique order identifier (`#SE-2026-XXXX`), 3-stage dispatch & commissioning timeline, and downloadable printable invoice receipt.
- **Customer Account Dashboard**: Past solar orders, linear warranty bond certificates, and registered rooftop installation addresses.

---

## 🛠️ Tech Stack

- **Framework**: React 18
- **Styling**: Tailwind CSS 3 (Custom Light Theme Color Tokens)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite 6
- **Storage**: Browser LocalStorage for Cart & Session state

---

## 🚀 Running Locally

```bash
# Clone the repository
git clone https://github.com/anabhayventures/SOLAR-ENERGY.git

# Navigate to project folder
cd SOLAR-ENERGY

# Install dependencies
npm install

# Start Vite development server
npm run dev
```

Visit `http://localhost:3000` in your browser.

---

## 📄 License & Attribution

All rights reserved to **Anabhay Ventures**.  
Unauthorized reproduction, distribution, or commercial exploitation without written consent is prohibited.
