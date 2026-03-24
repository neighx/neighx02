/*
  # Extend Schema for neighx Platform

  1. Updates to Existing Tables
    - `profiles` table
      - Add `bio` (text) - Profile biography/description
      - Add `instagram_url` (text) - Instagram profile link
  
  2. New Tables
    - `menus`
      - `id` (uuid, primary key)
      - `profile_id` (uuid, foreign key) - Reference to profiles
      - `title` (text) - Menu item title
      - `price` (integer) - Price in yen
      - `duration` (integer) - Duration in minutes
      - `description` (text) - Menu item description
      - `created_at` (timestamp)
    
  3. Updates to Bookings Table
    - Add `user_contact` (text) - User contact information
    - Add `menu_id` (uuid, foreign key) - Reference to menus
  
  4. Security
    - Enable RLS on menus table
    - Add policies for public read access
    - Update existing policies as needed
*/

-- Add new columns to profiles table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'bio'
  ) THEN
    ALTER TABLE profiles ADD COLUMN bio text;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'instagram_url'
  ) THEN
    ALTER TABLE profiles ADD COLUMN instagram_url text;
  END IF;
END $$;

-- Create menus table
CREATE TABLE IF NOT EXISTS menus (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  price integer NOT NULL,
  duration integer NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Add new columns to bookings table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'bookings' AND column_name = 'user_contact'
  ) THEN
    ALTER TABLE bookings ADD COLUMN user_contact text;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'bookings' AND column_name = 'menu_id'
  ) THEN
    ALTER TABLE bookings ADD COLUMN menu_id uuid REFERENCES menus(id) ON DELETE SET NULL;
  END IF;
END $$;

-- Enable RLS on menus table
ALTER TABLE menus ENABLE ROW LEVEL SECURITY;

-- Create policies for menus
CREATE POLICY "Menus are viewable by everyone"
  ON menus FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create menus"
  ON menus FOR INSERT
  WITH CHECK (true);

-- Clear existing sample data
DELETE FROM bookings;
DELETE FROM menus;
DELETE FROM profiles;

-- Insert new profile data for neighx
INSERT INTO profiles (name, category, location, price_from, video_url, bio, instagram_url, description, rating) VALUES
  (
    'TAKUMI STUDIO',
    '音楽',
    '渋谷',
    5000,
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    'プロ仕様のレコーディングスタジオ。アーティストの想いを音に。渋谷駅から徒歩5分、最新機材完備。',
    'https://instagram.com/takumistudio',
    'Professional recording studio in Shibuya with state-of-the-art equipment',
    4.9
  ),
  (
    'RINA NAIL',
    'ネイル',
    '三軒茶屋',
    6000,
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    '一人一人の個性を引き出すネイルデザイン。トレンドからシンプルまで幅広く対応。三軒茶屋の隠れ家サロン。',
    'https://instagram.com/rinanail',
    'Personalized nail art in cozy Sangenjaya salon',
    4.8
  ),
  (
    'REMAKE TOKYO',
    '修理',
    '下北沢',
    4000,
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    '職人技で靴に新しい命を。リペア・リメイク・カスタム何でもお任せ。20年の経験と確かな技術。',
    NULL,
    'Expert shoe repair and customization in Shimokitazawa',
    4.9
  );

-- Insert menu items for TAKUMI STUDIO
INSERT INTO menus (profile_id, title, price, duration, description)
SELECT 
  id,
  'レコーディング（1時間）',
  5000,
  60,
  'ボーカル・楽器の本格レコーディング。エンジニアのミックス込み。'
FROM profiles WHERE name = 'TAKUMI STUDIO';

INSERT INTO menus (profile_id, title, price, duration, description)
SELECT 
  id,
  'マスタリング',
  8000,
  90,
  '楽曲の最終調整。配信クオリティに仕上げます。'
FROM profiles WHERE name = 'TAKUMI STUDIO';

-- Insert menu items for RINA NAIL
INSERT INTO menus (profile_id, title, price, duration, description)
SELECT 
  id,
  'ワンカラー + アート',
  6000,
  90,
  '好きなカラー＋お好みのアートデザイン1本。'
FROM profiles WHERE name = 'RINA NAIL';

INSERT INTO menus (profile_id, title, price, duration, description)
SELECT 
  id,
  'フルデザイン',
  9500,
  120,
  '10本すべてオリジナルデザイン。トレンドネイルもお任せ。'
FROM profiles WHERE name = 'RINA NAIL';

-- Insert menu items for REMAKE TOKYO
INSERT INTO menus (profile_id, title, price, duration, description)
SELECT 
  id,
  'かかと修理',
  4000,
  45,
  'すり減ったかかとを新品同様に。その場で対応可能。'
FROM profiles WHERE name = 'REMAKE TOKYO';

INSERT INTO menus (profile_id, title, price, duration, description)
SELECT 
  id,
  'オールソール交換',
  12000,
  60,
  '靴底全体を交換。お気に入りの靴が生まれ変わります。'
FROM profiles WHERE name = 'REMAKE TOKYO';