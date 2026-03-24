'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader as Loader2 } from 'lucide-react';
import { supabase, Profile } from '@/lib/supabase';
import { ProfileCard } from '@/components/ProfileCard';
import { Toaster } from 'sonner';

export default function Home() {
  const router = useRouter();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProfiles();
  }, []);

  async function fetchProfiles() {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('rating', { ascending: false });

      if (error) throw error;

      setProfiles(data || []);
    } catch (err) {
      console.error('Error fetching profiles:', err);
      setError('プロフィールの読み込みに失敗しました');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#0F0F0F]">
        <div className="w-16 h-16 border-4 border-[#7C3AED] border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-white text-lg">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0F0F0F] text-white">
        <div className="text-center space-y-4">
          <p className="text-xl">{error}</p>
          <button
            onClick={() => {
              setError(null);
              setLoading(true);
              fetchProfiles();
            }}
            className="px-6 py-3 bg-[#7C3AED] hover:bg-[#6D28D9] rounded-xl font-semibold transition-colors"
          >
            再試行
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Toaster position="top-center" richColors />
      <div className="bg-[#0F0F0F] min-h-screen overflow-y-scroll snap-y snap-mandatory">
        <div className="fixed top-0 left-0 right-0 z-50 bg-[#0F0F0F]/80 backdrop-blur-md border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">neighx</h1>
                <p className="text-xs text-gray-400">Your local skilled neighbor.</p>
              </div>
              <button
                onClick={() => router.push("/mypage")}
                className="px-4 py-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-xl font-semibold text-sm transition"
              >
                マイページ
              </button>
            </div>
          </div>
        </div>

        <div className="pt-16">
          {profiles.map((profile) => (
            <ProfileCard key={profile.id} profile={profile} />
          ))}

          {profiles.length === 0 && (
            <div className="flex items-center justify-center min-h-screen text-white">
              <p className="text-xl">プロフィールがありません</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
