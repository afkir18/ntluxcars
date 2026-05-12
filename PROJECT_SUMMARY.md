# NT LUX CARS - Project Summary

## 🚗 Luxury Car Rental Marketplace for Morocco

### Overview
A production-ready, premium luxury car rental marketplace built with Next.js 14, featuring a sophisticated black and orange theme with glassmorphism design. The platform connects luxury car rental agencies with customers across Morocco.

---

## 📁 Project Structure

```
nt-lux-cars/
├── app/                          # Next.js 14 App Router
│   ├── (main)/                   # Main website routes
│   │   ├── page.tsx              # Homepage
│   │   ├── cars/
│   │   │   ├── page.tsx          # Car listing with filters
│   │   │   └── [id]/
│   │   │       └── page.tsx      # Car detail page
│   │   ├── cities/
│   │   │   ├── page.tsx          # Cities listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx      # City detail page
│   │   ├── auth/
│   │   │   └── page.tsx          # Authentication page
│   │   ├── favorites/
│   │   │   └── page.tsx          # User favorites
│   │   ├── about/
│   │   │   └── page.tsx          # About us
│   │   ├── contact/
│   │   │   └── page.tsx          # Contact page
│   │   ├── privacy/
│   │   │   └── page.tsx          # Privacy policy
│   │   └── terms/
│   │       └── page.tsx          # Terms of service
│   ├── (dashboard)/              # Dashboard routes (protected)
│   │   ├── agency/
│   │   │   └── page.tsx          # Agency dashboard
│   │   └── admin/
│   │       └── page.tsx          # Admin panel
│   ├── api/
│   │   └── auth/
│   │       └── route.ts          # Auth API route
│   ├── layout.tsx                # Root layout with SEO
│   ├── loading.tsx               # Loading state
│   ├── error.tsx                 # Error boundary
│   ├── not-found.tsx             # 404 page
│   ├── globals.css               # Global styles
│   ├── sitemap.ts                # Dynamic sitemap
│   ├── robots.ts                 # Robots.txt
│   ├── manifest.ts               # PWA manifest
│   └── opengraph-image.tsx       # OG image generation
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx            # Premium navigation
│   │   └── Footer.tsx            # Footer with links
│   ├── sections/
│   │   ├── HeroSection.tsx       # Fullscreen hero with search
│   │   ├── FeaturedCars.tsx      # Featured cars grid
│   │   ├── CategoriesSection.tsx # Browse by category
│   │   ├── CitiesSection.tsx     # Top cities showcase
│   │   ├── WhyChooseUs.tsx       # Features & stats
│   │   ├── TestimonialsSection.tsx # Customer reviews
│   │   ├── PartnersSection.tsx   # Partner agencies
│   │   ├── FAQSection.tsx        # Accordion FAQ
│   │   └── CTASection.tsx        # Call-to-action
│   └── ui/
│       ├── CarCard.tsx           # Luxury car card
│       ├── SectionHeader.tsx     # Section title component
│       ├── AnimatedCounter.tsx   # Animated statistics
│       └── SearchBar.tsx         # Advanced search form
│
├── hooks/
│   ├── useAuth.ts                # Authentication hook
│   ├── useFavorites.ts           # Favorites management
│   └── useLanguage.ts            # i18n with EN/FR/AR
│
├── lib/
│   ├── supabase.ts               # Supabase client & queries
│   └── utils.ts                  # Utility functions
│
├── types/
│   └── index.ts                  # TypeScript interfaces
│
├── supabase/
│   └── schema.sql                # Database schema
│
├── public/
│   └── images/                   # Static assets
│
├── middleware.ts                 # Route protection
├── tailwind.config.ts            # Custom theme config
├── next.config.mjs               # Next.js configuration
├── package.json                  # Dependencies
└── README.md                     # Documentation
```

---

## ✨ Key Features

### Design & UX
- **Premium Black & Orange Theme** - Luxury aesthetic with #0B0B0B and #FF5A1F
- **Glassmorphism Design** - Modern frosted glass cards and overlays
- **Smooth Animations** - Framer Motion powered transitions
- **Cinematic Backgrounds** - Fullscreen hero with parallax effects
- **Responsive Design** - Mobile-first, works on all devices
- **RTL Support** - Full Arabic language support

### Functionality
- **Advanced Search** - Filter by city, brand, category, price, transmission, fuel
- **Car Listings** - Beautiful cards with WhatsApp booking integration
- **Car Details** - Gallery slider, specs, features, sticky booking sidebar
- **Multi-language** - English, French, Arabic with dynamic switching
- **Authentication** - Email/password + social login (Google, Facebook)
- **Favorites System** - Save and manage wishlist
- **Agency Dashboard** - Manage cars, bookings, leads, analytics
- **Admin Panel** - User management, agency verification, platform analytics
- **WhatsApp Integration** - One-click booking via WhatsApp
- **SEO Optimized** - Meta tags, Open Graph, structured data, sitemap

### Tech Stack
- **Next.js 14** - App Router, Server Components
- **React 18** - Concurrent features
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations
- **Supabase** - Backend, Auth, Database
- **Lucide React** - Icons
- **Swiper** - Carousels (ready to integrate)

---

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.local.example .env.local
   # Fill in your Supabase credentials
   ```

3. **Database Setup**
   - Run `supabase/schema.sql` in your Supabase SQL editor
   - Set up Row Level Security policies
   - Configure auth providers

4. **Development Server**
   ```bash
   npm run dev
   ```

5. **Build for Production**
   ```bash
   npm run build
   ```

---

## 🎯 SEO Keywords Optimized

- location voiture maroc
- location voiture marrakech
- luxury car rental morocco
- rent car casablanca
- location voiture luxe maroc
- car rental agadir
- location voiture tanger
- luxury car rental rabat
- premium car hire morocco
- mercedes rental marrakech

---

## 📱 Pages Overview

| Page | Route | Features |
|------|-------|----------|
| Home | `/` | Hero, search, featured cars, categories, cities, testimonials, FAQ |
| Cars | `/cars` | Grid/list view, advanced filters, sorting |
| Car Detail | `/cars/[id]` | Gallery, specs, booking form, similar cars |
| Cities | `/cities` | All cities with car counts |
| City Detail | `/cities/[slug]` | City-specific car listings |
| Auth | `/auth` | Sign in/up with social login |
| Favorites | `/favorites` | Saved cars (auth required) |
| About | `/about` | Company story, team, values |
| Contact | `/contact` | Contact form, info, business hours |
| Agency Dashboard | `/agency` | Car management, bookings, analytics |
| Admin Panel | `/admin` | User/agency management, verification |

---

## 🔒 Security Features

- Row Level Security (RLS) on all tables
- JWT-based authentication
- Protected dashboard routes via middleware
- Input validation and sanitization
- HTTPS enforcement headers
- XSS and CSRF protection

---

## 📞 Support

For questions or support:
- Email: contact@ntluxcars.com
- WhatsApp: +212 6 00 00 00 00
- Website: https://ntluxcars.com

---

**Built with ❤️ for Morocco's luxury car rental market**
© 2024 NT LUX CARS - All Rights Reserved
