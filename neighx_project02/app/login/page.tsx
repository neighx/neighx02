"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { signIn, signUp } from "@/lib/auth";
import { useAuth } from "@/hooks/useAuth";
import { Mail, Lock, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && user) {
      router.push("/mypage");
    }
  }, [user, authLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignUp) {
        const { error } = await signUp(email, password);
        if (error) throw error;

        toast.success("アカウントを作成しました！", {
          description: "ログインしてください。",
        });
        setIsSignUp(false);
      } else {
        const { error } = await signIn(email, password);
        if (error) throw error;

        toast.success("ログインしました！");
        router.push("/mypage");
      }
    } catch (error: any) {
      console.error("Auth error:", error);
      toast.error(isSignUp ? "アカウント作成に失敗しました" : "ログインに失敗しました", {
        description: error.message || "もう一度お試しください。",
      });
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-[#7C3AED] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <button
          onClick={() => router.push("/")}
          className="mb-6 flex items-center gap-2 text-white/70 hover:text-white transition"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>ホームに戻る</span>
        </button>

        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              {isSignUp ? "アカウント作成" : "ログイン"}
            </h1>
            <p className="text-gray-400">neighx</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-white/90 mb-2 flex items-center gap-2">
                <Mail className="h-4 w-4" />
                メールアドレス
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3.5 bg-white/10 border-2 border-white/20 rounded-xl focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20 outline-none transition-all text-white placeholder-white/40"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-white/90 mb-2 flex items-center gap-2">
                <Lock className="h-4 w-4" />
                パスワード
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3.5 bg-white/10 border-2 border-white/20 rounded-xl focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20 outline-none transition-all text-white placeholder-white/40"
                placeholder="••••••••"
                minLength={6}
              />
              {isSignUp && (
                <p className="text-xs text-gray-400 mt-2">
                  6文字以上で入力してください
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-6 py-4 rounded-xl font-bold text-lg shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "処理中..." : isSignUp ? "アカウント作成" : "ログイン"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-[#7C3AED] hover:text-[#6D28D9] font-semibold transition"
            >
              {isSignUp
                ? "すでにアカウントをお持ちの方はこちら"
                : "新規登録はこちら"}
            </button>
          </div>
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          ログインすることで利用規約とプライバシーポリシーに同意したものとみなされます
        </p>
      </div>
    </div>
  );
}
