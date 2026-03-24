# TikTok風 縦スクロール型予約プラットフォーム

A modern, production-ready booking platform with TikTok-style vertical scrolling interface built with Next.js 13, Supabase, and Tailwind CSS.

## Features

- **Vertical Scroll Interface**: TikTok-style full-screen vertical scrolling experience
- **Video Backgrounds**: Engaging video backgrounds for each profile
- **Real-time Bookings**: Instant booking system with Supabase backend
- **Responsive Design**: Beautiful UI that works on all devices
- **Type-Safe**: Full TypeScript support for reliability
- **Modern Stack**: Next.js 13 App Router, React 18, Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 13 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS, Lucide Icons
- **Database**: Supabase (PostgreSQL)
- **UI Components**: Shadcn/ui, Sonner (Toast notifications)

## Database Schema

### Profiles Table
- `id`: UUID (Primary Key)
- `name`: Text - Profile name
- `category`: Text - Service category
- `location`: Text - Location/area
- `price_from`: Integer - Starting price
- `video_url`: Text - Video background URL
- `description`: Text - Profile description
- `rating`: Numeric - Average rating
- `created_at`: Timestamp

### Bookings Table
- `id`: UUID (Primary Key)
- `user_name`: Text - Customer name
- `profile_id`: UUID - Reference to profiles
- `date`: Date - Booking date
- `time`: Text - Booking time
- `status`: Text - Status (pending, confirmed, cancelled)
- `created_at`: Timestamp

## Security

- Row Level Security (RLS) enabled on all tables
- Public read access for profiles
- Controlled access for bookings
- Secure environment variable handling

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account and project

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Set up environment variables in `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page with vertical scroll
│   └── globals.css         # Global styles
├── components/
│   ├── ProfileCard.tsx     # Individual profile card component
│   └── BookingModal.tsx    # Booking form modal
├── lib/
│   └── supabase.ts         # Supabase client and types
└── README.md
```

## Key Features Implementation

### Vertical Scrolling
- Uses CSS `snap-y` and `snap-mandatory` for smooth scrolling
- Each profile takes full viewport height
- Snap-to-section behavior for better UX

### Video Backgrounds
- Auto-playing, looped, muted videos
- Gradient overlays for better text readability
- Optimized for performance

### Booking System
- Modal-based booking form
- Real-time data validation
- Toast notifications for user feedback
- Date picker with minimum date validation

## Customization

### Adding New Profiles

Use the Supabase SQL Editor or API to insert new profiles:

```sql
INSERT INTO profiles (name, category, location, price_from, video_url, description, rating)
VALUES ('Your Service', 'Category', 'Location', 10000, 'video_url', 'Description', 4.8);
```

### Modifying Design

- Colors: Edit Tailwind classes in components
- Layout: Modify components in `components/` directory
- Styling: Adjust global styles in `app/globals.css`

## Next Steps

Recommended features to add:

1. **Authentication**: User login/signup with Supabase Auth
2. **Payment Integration**: Stripe for payment processing
3. **Real-time Chat**: Direct messaging between users
4. **Admin Dashboard**: Manage profiles and bookings
5. **Search & Filter**: Find profiles by category/location
6. **Review System**: User reviews and ratings
7. **Image Gallery**: Multiple images per profile
8. **Calendar Integration**: Google Calendar sync

## Performance Optimization

- Lazy loading for videos
- Image optimization with Next.js Image component
- Server-side rendering where appropriate
- Efficient database queries with proper indexing

## License

MIT License - feel free to use this for your own projects!
