"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { Calendar, Clock, User, CreditCard } from "lucide-react";
import { toast } from "sonner";
import { createStripeCheckout } from "@/lib/stripe";

interface BookingFormProps {
  profile_id: string;
  profileName: string;
  price?: number;
}

export function BookingForm({ profile_id, profileName, price = 5000 }: BookingFormProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast.error("ログインが必要です", {
        description: "ログインページに移動します",
      });
      router.push("/login");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.from("bookings").insert([
        {
          profile_id,
          user_id: user.id,
          user_name: userName,
          date,
          time,
          status: "pending",
          payment_status: "unpaid",
        },
      ]);

      if (error) throw error;

      toast.success("予約が完了しました！", {
        description: `${profileName}の予約を受け付けました。`,
      });

      setUserName("");
      setDate("");
      setTime("");
    } catch (error) {
      console.error("Booking error:", error);
      toast.error("予約に失敗しました", {
        description: "もう一度お試しください。",
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast.error("ログインが必要です", {
        description: "ログインページに移動します",
      });
      router.push("/login");
      return;
    }

    if (!userName || !date || !time) {
      toast.error("すべての項目を入力してください");
      return;
    }

    setPaymentLoading(true);

    try {
      const bookingData = {
        profile_id,
        user_id: user.id,
        user_name: userName,
        date,
        time,
      };

      const checkoutUrl = await createStripeCheckout(
        "予約サービス",
        price,
        profileName,
        bookingData
      );

      window.location.href = checkoutUrl;
    } catch (error) {
      console.error("Payment error:", error);
      toast.error("決済処理に失敗しました", {
        description: "もう一度お試しください。",
      });
      setPaymentLoading(false);
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
      <h3 className="text-xl font-bold mb-6">予約フォーム</h3>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-white/90 mb-2 flex items-center gap-2">
            <User className="h-4 w-4" />
            お名前
          </label>
          <input
            type="text"
            required
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="w-full px-4 py-3.5 bg-white/10 border-2 border-white/20 rounded-xl focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-200 outline-none transition-all text-white placeholder-white/40"
            placeholder="山田太郎"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-white/90 mb-2 flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            予約日
          </label>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            className="w-full px-4 py-3.5 bg-white/10 border-2 border-white/20 rounded-xl focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-200 outline-none transition-all text-white placeholder-white/40"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-white/90 mb-2 flex items-center gap-2">
            <Clock className="h-4 w-4" />
            時間
          </label>
          <select
            required
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full px-4 py-3.5 bg-white/10 border-2 border-white/20 rounded-xl focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-200 outline-none transition-all text-white"
          >
            <option value="" className="bg-[#0F0F0F]">
              選択してください
            </option>
            <option value="10:00" className="bg-[#0F0F0F]">
              10:00
            </option>
            <option value="11:00" className="bg-[#0F0F0F]">
              11:00
            </option>
            <option value="12:00" className="bg-[#0F0F0F]">
              12:00
            </option>
            <option value="13:00" className="bg-[#0F0F0F]">
              13:00
            </option>
            <option value="14:00" className="bg-[#0F0F0F]">
              14:00
            </option>
            <option value="15:00" className="bg-[#0F0F0F]">
              15:00
            </option>
            <option value="16:00" className="bg-[#0F0F0F]">
              16:00
            </option>
            <option value="17:00" className="bg-[#0F0F0F]">
              17:00
            </option>
            <option value="18:00" className="bg-[#0F0F0F]">
              18:00
            </option>
            <option value="19:00" className="bg-[#0F0F0F]">
              19:00
            </option>
            <option value="20:00" className="bg-[#0F0F0F]">
              20:00
            </option>
          </select>
        </div>

        <div className="flex flex-col gap-3">
          <button
            type="submit"
            disabled={loading || paymentLoading}
            className="w-full bg-white/10 hover:bg-white/20 text-white px-6 py-4 rounded-xl font-bold text-lg border-2 border-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "予約中..." : "予約を確定する"}
          </button>

          <button
            type="button"
            onClick={handlePaymentSubmit}
            disabled={loading || paymentLoading}
            className="w-full bg-gradient-to-r from-[#7C3AED] to-[#EC4899] hover:from-[#6D28D9] hover:to-[#DB2777] text-white px-6 py-4 rounded-xl font-bold text-lg shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <CreditCard className="h-5 w-5" />
            {paymentLoading ? "決済画面へ移動中..." : "決済して予約"}
          </button>
        </div>
      </form>
    </div>
  );
}
