'use client';

import { useState } from 'react';
import { X, Calendar, Clock, User, Phone } from 'lucide-react';
import { Profile, Menu, supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { createStripeCheckout } from '@/lib/stripe';

interface BookingModalProps {
  profile: Profile;
  selectedMenu?: Menu;
  isOpen: boolean;
  onClose: () => void;
}

export function BookingModal({ profile, selectedMenu, isOpen, onClose }: BookingModalProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [userName, setUserName] = useState('');
  const [userContact, setUserContact] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast.error('ログインが必要です', {
        description: 'ログインページに移動します',
      });
      router.push('/login');
      return;
    }

    if (!selectedMenu) {
      toast.error('メニューを選択してください');
      return;
    }

    setLoading(true);

    try {
      const bookingData = {
        profile_id: profile.id,
        menu_id: selectedMenu.id,
        user_name: userName,
        user_contact: userContact,
        date,
        time,
        user_id: user.id,
      };

      const checkoutUrl = await createStripeCheckout(
        selectedMenu.title,
        selectedMenu.price,
        profile.name,
        bookingData
      );

      window.location.href = checkoutUrl;
    } catch (error) {
      console.error('Booking error:', error);
      toast.error('予約に失敗しました', {
        description: 'もう一度お試しください。',
      });
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between rounded-t-3xl">
          <h3 className="text-2xl font-bold text-gray-900">予約フォーム</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-2xl border border-purple-100">
            <h4 className="font-semibold text-gray-900 mb-1">{profile.name}</h4>
            <p className="text-sm text-gray-600">{profile.category}</p>
            {selectedMenu ? (
              <div className="mt-3 pt-3 border-t border-purple-200">
                <p className="text-sm font-medium text-gray-700">{selectedMenu.title}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-lg font-bold text-[#7C3AED]">
                    ¥{selectedMenu.price.toLocaleString()}
                  </span>
                  <span className="text-sm text-gray-500">
                    {selectedMenu.duration}分
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-lg font-bold text-[#7C3AED] mt-2">
                ¥{profile.price_from.toLocaleString()}〜
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <User className="h-4 w-4" />
                お名前
              </label>
              <input
                type="text"
                required
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-200 outline-none transition-all text-base"
                placeholder="山田太郎"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Phone className="h-4 w-4" />
                連絡先
              </label>
              <input
                type="tel"
                required
                value={userContact}
                onChange={(e) => setUserContact(e.target.value)}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-200 outline-none transition-all text-base"
                placeholder="090-1234-5678"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                予約日
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-200 outline-none transition-all text-base"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Clock className="h-4 w-4" />
                時間
              </label>
              <select
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-200 outline-none transition-all text-base"
              >
                <option value="">選択してください</option>
                <option value="10:00">10:00</option>
                <option value="11:00">11:00</option>
                <option value="12:00">12:00</option>
                <option value="13:00">13:00</option>
                <option value="14:00">14:00</option>
                <option value="15:00">15:00</option>
                <option value="16:00">16:00</option>
                <option value="17:00">17:00</option>
                <option value="18:00">18:00</option>
                <option value="19:00">19:00</option>
                <option value="20:00">20:00</option>
              </select>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors text-base"
              >
                キャンセル
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-6 py-4 rounded-xl font-semibold shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-base"
              >
                {loading ? '処理中...' : '予約を確定する'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
