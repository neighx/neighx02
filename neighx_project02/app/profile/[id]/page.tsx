"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase, type Profile, type Menu } from "@/lib/supabase";
import { ArrowLeft, Instagram, Clock, MapPin } from "lucide-react";
import { BookingModal } from "@/components/BookingModal";
import { BookingForm } from "@/components/BookingForm";

export default function ProfilePage() {
  const params = useParams();
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState<Menu | null>(null);

  useEffect(() => {
    fetchProfileAndMenus();
  }, [params.id]);

  async function fetchProfileAndMenus() {
    setLoading(true);

    const { data: profileData } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", params.id)
      .maybeSingle();

    const { data: menusData } = await supabase
      .from("menus")
      .select("*")
      .eq("profile_id", params.id);

    setProfile(profileData);
    setMenus(menusData || []);
    setLoading(false);
  }

  const handleBooking = (menu: Menu) => {
    setSelectedMenu(menu);
    setIsBookingOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#7C3AED] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center text-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">プロフィールが見つかりません</h2>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-3 bg-[#7C3AED] rounded-xl hover:bg-[#6D28D9] transition"
          >
            ホームに戻る
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white">
      <div className="relative h-[50vh] min-h-[400px]">
        {profile.video_url && (
          <video
            src={profile.video_url}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/50 to-transparent"></div>

        <button
          onClick={() => router.push("/")}
          className="absolute top-4 left-4 z-10 p-3 bg-black/50 backdrop-blur-sm rounded-full hover:bg-black/70 transition"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">{profile.name}</h1>
              <div className="flex items-center gap-4 text-gray-300 mb-2">
                <span className="px-3 py-1 bg-[#7C3AED]/20 rounded-full text-sm">
                  {profile.category}
                </span>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{profile.location}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#7C3AED]">
                  ¥{profile.price_from.toLocaleString()}〜
                </span>
                {profile.rating && (
                  <span className="text-yellow-400">★ {profile.rating}</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {profile.bio && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3">プロフィール</h2>
            <p className="text-gray-300 leading-relaxed">{profile.bio}</p>
          </div>
        )}

        {profile.instagram_url && (
          <div className="mb-8">
            <a
              href={profile.instagram_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl hover:from-purple-700 hover:to-pink-700 transition font-semibold"
            >
              <Instagram className="w-5 h-5" />
              Instagramを見る
            </a>
          </div>
        )}

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">メニュー</h2>
          <div className="space-y-4">
            {menus.map((menu) => (
              <div
                key={menu.id}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#7C3AED]/50 transition"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{menu.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{menu.duration}分</span>
                      </div>
                      <span className="text-2xl font-bold text-white">
                        ¥{menu.price.toLocaleString()}
                      </span>
                    </div>
                    {menu.description && (
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {menu.description}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => handleBooking(menu)}
                  className="w-full mt-4 px-6 py-3 bg-[#7C3AED] rounded-xl hover:bg-[#6D28D9] transition font-semibold"
                >
                  予約する
                </button>
              </div>
            ))}
          </div>
        </div>

        {menus.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <p>メニューがまだ登録されていません</p>
          </div>
        )}

        <div className="mt-12">
          <BookingForm profile_id={profile.id} profileName={profile.name} />
        </div>
      </div>

      {selectedMenu && (
        <BookingModal
          isOpen={isBookingOpen}
          onClose={() => {
            setIsBookingOpen(false);
            setSelectedMenu(null);
          }}
          profile={profile}
          selectedMenu={selectedMenu}
        />
      )}
    </div>
  );
}
