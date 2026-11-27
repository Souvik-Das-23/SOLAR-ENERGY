# SOLAR ENERGY — Premium Solar Retail Platform

> **Power Your Future. Naturally.**  
> A premium architectural solar energy retail brand and interactive e-commerce platform.  
> **All rights reserved to Anabhay Ventures.**

---

## ☀️ Overview & Brand Philosophy

**SOLAR ENERGY** is a premium renewable energy frontend designed with architectural poise and restrained luxury. Conceived for sustainable estates, villas, commercial corporate headquarters, and institutional solar adopters, the platform harmonizes technical energy specifications with editorial design.

### Design Palette
- **Forest Green** (`#153D32` / `#0B1B14`): Deep sustainable grounding and organic authority.
- **Warm Ivory** (`#FAF8F5` / `#F7F6F0`): Luxurious negative space and editorial catalog readability.
- **Solar Gold** (`#E9B949` / `#F59E0B`): Warm solar irradiance and refined micro-interactions.
- **Charcoal** (`#202722` / `#0A0B0D`): High-contrast architectural depth.

---

## 🏗️ Architecture & Development Phases

### Phase 01: Complete Homepage Frontend Design
- **Header & Navigation**: Sticky transparent-to-solid navigation with bespoke geometric sun logo, responsive mobile drawer, and shopping bag trigger.
- **Hero Section**: Editorial split composition featuring the headline *"Power Your Future. Naturally."*, supporting text *"Smarter solar solutions for a cleaner, brighter tomorrow."*, dual CTAs (*Explore Products* & *Discover Solar*), and an animated scroll indicator.
- **Product Categories**: Minimal image cards with numerical indices (`01`–`04`) for *Solar Panels*, *Solar Inverters*, *Solar Batteries*, and *Complete Solar Kits*.
- **Featured Products**: 4 realistic hardware cards with specs and prices in INR (₹) plus interactive preview modals.
- **Brand Statement**: High-impact editorial typographic showcase *"THE SUN IS OUR GREATEST RESOURCE."* paired with panoramic solar landscape photography and solar irradiance data.
- **Solar Solutions**: Dual showcases for *Solar for Homes* and *Solar for Businesses*.
- **Impact Statistics**: High-fidelity numerical counters for *Clean energy for tomorrow*, *Lower electricity bills*, and *Sustainable living*.
- **Testimonials**: Clean editorial client reviews from architects and commercial facility directors.
- **Footer**: Brand hierarchy, Bengaluru experience center contact placeholders, social links, and legal notices.

### Phase 02: Advanced Motion & Interaction
- **Sticky Ivory Scroll**: Seamless transition from transparent to warm ivory (`nav-scrolled-ivory`) on scroll, dynamically adjusting text and iconography to forest green and solar gold.
- **Hero Line-by-Line Reveal**: Staggered headline reveal using overflow masks and cubic-bezier easing (`[0.16, 1, 0.3, 1]`) with zero bounce.
- **Parallax Motion**: Subtle image parallax powered by Framer Motion (`useScroll`, `useTransform`).
- **Section Reveals**: Viewport-triggered fade-up and staggered card animations.
- **Micro-Interactions**: Tactile button taps, animated checkmark feedback on cart actions, and floating notification toasts.
- **Accessibility**: First-class support for `prefers-reduced-motion`.

### Phase 03: Premium E-commerce Shop Interface (`#shop`)
- **Shop Landing Page**:
  - Heading: *"Explore Solar Solutions."*
  - Subtitle: *"Thoughtfully selected energy products for a brighter tomorrow."*
  - Minimal breadcrumb navigation (`Home / Shop / [Category]`).
  - Promotional Banner: PM Surya Ghar Muft Bijli Yojana rooftop subsidy highlight (up to ₹78,000 direct subsidy).
  - 5 Category Cards: *Solar Panels*, *Solar Inverters*, *Solar Batteries*, *Solar Kits*, and *Solar Accessories*.
  - Best Sellers across India showcase.
- **Client-Side Filtering & Sorting**:
  - Filter by Category, Brand (*Tata Power Solar*, *Waaree*, *Luminous*, *UTL*), Price Range (INR), Capacity/Wattage Tier, and Availability Status.
  - One-click Clear All with active filter counter badges.
  - Sorting: *Featured*, *Price: Low to High*, *Price: High to Low*, *Newest*, *Popularity*.
- **Controls**: 3/4-Column Grid View and detailed Horizontal List View toggle.
- **Product Quick-View**: Modal preview with full specifications and warranty details.

### Phase 04: Premium Product Details Page (`#product/:id`)
- **Product Gallery**: Large hero photograph with cursor-following lens zoom and 5 high-resolution thumbnail angles.
- **Product Configuration**:
  - Rated capacity / wattage selector (e.g. 535W, 545W, 550W).
  - Architectural finish / variant selector (e.g. Obsidian All-Black, Silver Anodized, Bifacial).
  - Quantity increment/decrement controls.
  - Interactive wishlist heart toggle.
  - Add to Specification Bag action with instant feedback.
  - Buy Now simulation dialog.
- **In-Depth Tabs**:
  - *Overview*: Low-light conversion, damp-heat resistance, and tropical climate tolerance.
  - *Key Features*: Half-cut 16BB topology, -0.30%/°C thermal coefficient, anti-PID architecture.
  - *Benefits*: Electricity tariff offset, architectural aesthetics, silent operation, carbon abatement.
  - *Technical Specifications*: Architectural parameters table (Rated Power, Efficiency, Cell Technology, Operating Temp, Dimensions, Weight, System Voltage, Glass, Junction Box, Load Capacity, Certifications).
  - *Warranty Information*: 12-Year Workmanship and 30-Year Linear Output guarantees.
- **Reviews & Ratings**:
  - Overall rating score and 5-star distribution breakdown.
  - Verified customer reviews from architects and engineers across India.
  - Interactive review submission form (demo) with dynamic list update.
- **Related Products**: 4 complementary hardware cards with direct navigation.

### Phase 05: Shopping Cart & Mini Cart UI (`#cart`)
- **Shared Cart State (`CartContext.jsx`)**:
  - React Context with automatic `localStorage` persistence (`solar_energy_cart_v1`).
  - Safe quantity validation (prevents zero or negative quantities).
  - Real-time calculations: Hardware Subtotal, Catalog Discounts, Coupon Discounts (`SOLAR5`, `SOLAR10`), Free Priority Delivery, and Total Amount in INR.
  - Synchronized navbar shopping bag badge.
- **Mini Cart Drawer (`MiniCartDrawer.jsx`)**:
  - Framer Motion slide-in drawer from the right.
  - Thumbnail preview, specifications, quantity modifiers, item removal, and subtotal.
  - Dual CTAs: *"View Full Cart"* and *"Continue Shopping"*.
  - Empty cart state with minimal solar emblem and *"Explore Products"* action.
- **Shopping Cart Page (`CartPage.jsx`)**:
  - Editorial layout with breadcrumb navigation.
  - Detailed product manifest table with item subtotals.
  - Sticky Order Summary card with interactive coupon input and quote checkout simulation modal.
  - Trust badges: 30-Year Performance Guarantee, Hydraulic Tailgate Logistics, and PM Surya Ghar Subsidy Ready.

---

## 🛠️ Tech Stack

- **Framework**: React 18
- **Bundler & Dev Server**: Vite 6
- **Routing**: React Router & Hash Navigation
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion 11
- **Icons**: Lucide React
- **Typography**: Plus Jakarta Sans, Playfair Display, Cinzel, JetBrains Mono

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or pnpm

### Installation & Run

```bash
# 1. Clone repository
git clone https://github.com/Souvik-Das-23/SOLAR-ENERGY.git
cd SOLAR-ENERGY

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
# Server runs live at: http://localhost:3000/

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

---

## 📄 Legal & Copyright

**© 2026 SOLAR ENERGY. All rights reserved to Anabhay Ventures.**  
All product trademarks, logos, and brand names (including *Tata Power Solar*, *Waaree*, *Luminous*, and *UTL*) are the property of their respective owners. Hardware specifications, pricing in INR, and subsidy estimates are provided for architectural demonstration and frontend prototyping purposes.
