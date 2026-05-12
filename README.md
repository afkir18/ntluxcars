# NT LUX CARS - Luxury Car Rental Morocco

A premium luxury car rental marketplace built with Next.js 14, Tailwind CSS, and Supabase.

## Features

- **Premium UI/UX** - Luxury black and orange theme with glassmorphism design
- **Multi-language** - English, French, and Arabic support with RTL
- **Advanced Search** - Filter by city, brand, category, price, transmission, fuel type
- **Car Listings** - Beautiful card layouts with WhatsApp integration
- **Car Details** - Full gallery, specifications, features, and booking form
- **City Pages** - Dynamic city-specific car listings
- **Agency Dashboard** - Manage cars, bookings, and leads
- **Admin Panel** - User management, agency verification, analytics
- **Authentication** - Email/password and social login
- **Favorites** - Save cars to wishlist
- **SEO Optimized** - Meta tags, Open Graph, structured data
- **Responsive** - Mobile-first design
- **Dark Mode** - Native dark theme

## Tech Stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS
- Framer Motion (animations)
- Supabase (backend + auth)
- Lucide React (icons)
- Swiper (carousels)

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Copy `.env.local.example` to `.env.local` and fill in your Supabase credentials
4. Run the development server: `npm run dev`
5. Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloudinary_name
NEXT_PUBLIC_WHATSAPP_NUMBER=+212600000000
```

## Database Schema

### cars
- id, brand, model, year, category, price_per_day, price_per_week, price_per_month
- transmission, fuel_type, seats, doors, images[], features[], specifications{}
- city, agency_id, agency_name, rating, reviews_count, availability, featured

### agencies
- id, name, logo, city, phone, whatsapp, email, rating, cars_count, verified

### users
- id, email, full_name, phone, avatar, role, favorites[], created_at

### bookings
- id, car_id, user_id, pickup_date, return_date, pickup_location, return_location
- total_price, status, created_at

### favorites
- id, user_id, car_id

## SEO Keywords

- location voiture maroc
- location voiture marrakech
- luxury car rental morocco
- rent car casablanca
- location voiture luxe maroc
- car rental agadir
- location voiture tanger
- luxury car rental rabat

## License

MIT License - NT LUX CARS 2024
