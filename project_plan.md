# Grass Crown Landscaping LLC — Website Rebuild

## 1. Project Description
Rebuild the Grass Crown Landscaping LLC website — a premium, dark-themed landing page for a high-end landscaping service in Cicero, NY. The website conveys luxury, professionalism, and trust through a royal crown motif with gold accents on a deep dark background.

## 2. Page Structure
- `/` — Single-page landing with scroll-to-section navigation
  - Hero Section
  - Services Section
  - Portfolio/Gallery Section
  - CTA Banner
  - Why Us Section
  - About Section
  - Contact Section (with form)
  - Footer
- `/estimate` — Free estimate request page with detailed form
- `/booking` — Online booking page with multi-step flow (service → date/time → details → payment)

## 3. Core Features
- [x] Fixed navbar with scroll behavior and mobile menu
- [x] Full-screen hero with logo, tagline, and CTAs
- [x] Services grid (6 cards)
- [x] Portfolio gallery with hover effects
- [x] CTA banner section
- [x] Why Us / Trust indicators
- [x] About section with company info
- [x] Contact form with estimate request
- [x] Footer with navigation and links
- [x] Scroll reveal animations
- [x] Smooth scroll navigation

## 4. Data Model Design
No database needed for this single-page landing site. Contact form submissions will be handled via Readdy's built-in form feature.

## 5. Backend / Third-party Integration Plan
- None required for initial build. Contact form uses Readdy's built-in form handler.
- Optional future: Supabase for storing contact form submissions.

## 6. Development Phase Plan

### Phase 1: Foundation & Layout
- Goal: Set up Tailwind theme, global styles, and page structure
- Deliverable: Dark theme with gold accents configured, main page shell ready

### Phase 2: Sections & Components
- Goal: Build all page sections (Navbar, Hero, Services, Gallery, CTA, WhyUs, About, Contact, Footer)
- Deliverable: Fully styled and functional single-page website

### Phase 3: Interactions & Polish
- Goal: Add scroll animations, mobile menu, smooth scroll, form integration
- Deliverable: Production-ready website with animations and working form