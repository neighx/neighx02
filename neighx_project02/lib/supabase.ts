import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  name: string;
  category: string;
  location: string;
  price_from: number;
  video_url: string | null;
  description: string | null;
  bio: string | null;
  instagram_url: string | null;
  rating: number;
  user_id: string | null;
  created_at: string;
};

export type Menu = {
  id: string;
  profile_id: string;
  title: string;
  price: number;
  duration: number;
  description: string | null;
  created_at: string;
};

export type Booking = {
  id: string;
  user_name: string;
  user_contact: string | null;
  profile_id: string;
  menu_id: string | null;
  user_id: string | null;
  date: string;
  time: string;
  status: string;
  payment_status: string;
  stripe_session_id: string | null;
  created_at: string;
};

export type Message = {
  id: string;
  sender_id: string;
  receiver_id: string;
  booking_id: string | null;
  content: string;
  read: boolean;
  created_at: string;
};
