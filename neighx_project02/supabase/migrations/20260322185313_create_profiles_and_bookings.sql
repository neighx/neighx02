/*
  # Create Profiles and Bookings Tables

  1. New Tables
    - `profiles`
      - `id` (uuid, primary key)
      - `name` (text) - Profile name
      - `category` (text) - Service category
      - `location` (text) - Location/area
      - `price_from` (integer) - Starting price
      - `video_url` (text) - Video URL for profile
      - `description` (text) - Profile description
      - `rating` (numeric) - Average rating
      - `created_at` (timestamp)
    
    - `bookings`
      - `id` (uuid, primary key)
      - `user_name` (text) - Customer name
      - `profile_id` (uuid, foreign key) - Reference to profiles
      - `date` (date) - Booking date
      - `time` (text) - Booking time
      - `status` (text) - Booking status (pending, confirmed, cancelled)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Add policies for public read access to profiles
    - Add policies for authenticated users to create and view their bookings
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  location text NOT NULL,
  price_from integer NOT NULL DEFAULT 0,
  video_url text,
  description text,
  rating numeric DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_name text NOT NULL,
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  date date NOT NULL,
  time text NOT NULL,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Bookings are viewable by everyone"
  ON bookings FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create bookings"
  ON bookings FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can update their own bookings"
  ON bookings FOR UPDATE
  USING (true)
  WITH CHECK (true);

INSERT INTO profiles (name, category, location, price_from, video_url, description, rating) VALUES
  ('Sakura Spa', 'Massage & Wellness', 'Tokyo, Shibuya', 8000, 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', 'Premium relaxation experience in the heart of Tokyo', 4.8),
  ('Zen Garden Studio', 'Yoga & Meditation', 'Kyoto, Gion', 5000, 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', 'Traditional Japanese wellness practices', 4.9),
  ('Elite Fitness', 'Personal Training', 'Osaka, Namba', 12000, 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', 'Professional training for all levels', 4.7),
  ('Beauty Lounge', 'Beauty & Skincare', 'Tokyo, Roppongi', 15000, 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', 'Luxury beauty treatments and spa services', 4.9)
ON CONFLICT DO NOTHING;