"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CircleCheck as CheckCircle, ArrowRight, Chrome as Home } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function BookingSuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [updating, setUpdating] = useState(true);

  useEffect(() => {
    if (sessionId) {
      updateBookingStatus();
    }
  }, [sessionId]);

  async function updateBookingStatus() {
    try {
      const { error } = await supabase
        .from("bookings")
        .update({ payment_status: "paid" })
        .eq("stripe_session_id", sessionId);

      if (error) {
        console.error("Error updating booking:", error);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setUpdating(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/10">
          <div className="mb-6 flex justify-center">
            <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-white mb-3">
            予約が完了しました！
          </h1>

          <p className="text-gray-300 mb-8 leading-relaxed">
            {updating
              ? "予約情報を更新しています..."
              : "予約確認メールをお送りしました。マイページから予約の詳細を確認できます。"}
          </p>

          <div className="space-y-3">
            <button
              onClick={() => router.push("/mypage")}
              className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-2xl transition-all duration-300 flex items-center justify-center gap-3"
            >
              <span>マイページで確認</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => router.push("/")}
              className="w-full bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-3"
            >
              <Home className="w-5 h-5" />
              <span>ホームに戻る</span>
            </button>
          </div>
        </div>

        <p className="text-gray-500 text-sm mt-6">
          ご不明な点がございましたら、サポートまでお問い合わせください。
        </p>
      </div>
    </div>
  );
}
