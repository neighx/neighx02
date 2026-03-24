'use client';

import { useRouter } from 'next/navigation';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import { Profile } from '@/lib/supabase';

interface ProfileCardProps {
  profile: Profile;
}

export function ProfileCard({ profile }: ProfileCardProps) {
  const router = useRouter();

  const handleViewProfile = () => {
    router.push(`/profile/${profile.id}`);
  };

  return (
    <div className="relative h-screen w-full snap-start snap-always">
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-[#0F0F0F]" />

      {profile.video_url && (
        <video
          src={profile.video_url}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <div className="absolute inset-x-0 bottom-0 z-10 p-6 pb-10">
        <div className="space-y-5">
          <div className="space-y-3">
            <h2 className="text-4xl font-bold text-white drop-shadow-2xl">
              {profile.name}
            </h2>

            <div className="flex items-center gap-2 text-white/90">
              <div className="flex items-center gap-1 bg-amber-500 px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
                <Star className="h-4 w-4 fill-white" />
                <span>{profile.rating}</span>
              </div>
              <span className="text-sm bg-[#7C3AED] px-4 py-1.5 rounded-full font-semibold shadow-lg">
                {profile.category}
              </span>
            </div>

            <div className="flex items-center gap-2 text-white text-sm">
              <MapPin className="h-4 w-4" />
              <span className="font-medium">{profile.location}</span>
            </div>

            {profile.bio && (
              <p className="text-white/95 text-sm max-w-md line-clamp-2 bg-black/40 backdrop-blur-md px-4 py-3 rounded-xl leading-relaxed shadow-lg">
                {profile.bio}
              </p>
            )}

            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-white drop-shadow-lg">
                ¥{profile.price_from.toLocaleString()}
              </span>
              <span className="text-white/80 text-lg">〜</span>
            </div>
          </div>

          <button
            onClick={handleViewProfile}
            className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-8 py-5 rounded-2xl font-bold text-lg shadow-2xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3"
          >
            <span>詳細を見る・予約する</span>
            <ArrowRight className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
