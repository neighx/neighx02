"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { supabase, type Booking, type Profile } from "@/lib/supabase";
import { signOut } from "@/lib/auth";
import { Calendar, Clock, CreditCard, LogOut, MessageSquare, User, Chrome as Home } from "lucide-react";
import { toast } from "sonner";

export default function MyPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [profiles, setProfiles] = useState<{ [key: string]: Profile }>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
      return;
    }

    if (user) {
      fetchBookings();
    }
  }, [user, authLoading, router]);

  async function fetchBookings() {
    if (!user) return;

    try {
      const { data: bookingsData, error: bookingsError } = await supabase
        .from("bookings")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (bookingsError) throw bookingsError;

      setBookings(bookingsData || []);

      const profileIds = Array.from(new Set(bookingsData?.map((b) => b.profile_id) || []));
      const { data: profilesData } = await supabase
        .from("profiles")
        .select("*")
        .in("id", profileIds);

      const profilesMap: { [key: string]: Profile } = {};
      profilesData?.forEach((p) => {
        profilesMap[p.id] = p;
      });
      setProfiles(profilesMap);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      toast.error("予約情報の読み込みに失敗しました");
    } finally {
      setLoading(false);
    }
  }

  async function handleSignOut() {
    try {
      await signOut();
      toast.success("ログアウトしました");
      router.push("/");
    } catch (error) {
      console.error("Sign out error:", error);
      toast.error("ログアウトに失敗しました");
    }
  }

  function getPaymentStatusBadge(status: string) {
    const statusConfig = {
      paid: { text: "支払済", bg: "bg-green-500/20", color: "text-green-500" },
      pending: { text: "処理中", bg: "bg-yellow-500/20", color: "text-yellow-500" },
      unpaid: { text: "未払い", bg: "bg-red-500/20", color: "text-red-500" },
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.unpaid;

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.color}`}>
        {config.text}
      </span>
    );
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-[#7C3AED] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F] pb-20">
      <div className="bg-[#0F0F0F]/80 backdrop-blur-md border-b border-white/10 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">マイページ</h1>
              <p className="text-xs text-gray-400">{user?.email}</p>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl transition"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm">ログアウト</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button
            onClick={() => router.push("/")}
            className="bg-white/5 hover:bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/10 transition flex flex-col items-center gap-3"
          >
            <Home className="w-8 h-8 text-[#7C3AED]" />
            <span className="text-white font-semibold">ホーム</span>
          </button>
          <button
            onClick={() => router.push("/chat")}
            className="bg-white/5 hover:bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/10 transition flex flex-col items-center gap-3"
          >
            <MessageSquare className="w-8 h-8 text-[#7C3AED]" />
            <span className="text-white font-semibold">メッセージ</span>
          </button>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-[#7C3AED]" />
            予約履歴
          </h2>

          {bookings.length === 0 ? (
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-12 border border-white/10 text-center">
              <p className="text-gray-400">予約がまだありません</p>
              <button
                onClick={() => router.push("/")}
                className="mt-4 px-6 py-3 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-xl font-semibold transition"
              >
                プロフィールを見る
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => {
                const profile = profiles[booking.profile_id];
                return (
                  <div
                    key={booking.id}
                    className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-[#7C3AED]/50 transition"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-white mb-2">
                          {profile?.name || "Loading..."}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                          <span className="px-3 py-1 bg-white/10 rounded-full">
                            {profile?.category}
                          </span>
                        </div>
                      </div>
                      {getPaymentStatusBadge(booking.payment_status)}
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-white">
                        <Calendar className="w-4 h-4 text-[#7C3AED]" />
                        <span>{booking.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-white">
                        <Clock className="w-4 h-4 text-[#7C3AED]" />
                        <span>{booking.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-white">
                        <User className="w-4 h-4 text-[#7C3AED]" />
                        <span>{booking.user_name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-white">
                        <CreditCard className="w-4 h-4 text-[#7C3AED]" />
                        <span className="text-xs">
                          {booking.status === "pending" ? "処理中" : "確定済"}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/10">
                      <p className="text-xs text-gray-500">
                        予約日時: {new Date(booking.created_at).toLocaleDateString("ja-JP")}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
