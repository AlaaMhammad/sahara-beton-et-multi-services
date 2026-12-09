import { AlertTriangle, Trash2 } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteAccountModal({ isOpen, onConfirm, onCancel }: DeleteAccountModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4" dir="rtl">
      <div className="relative bg-[#0a0a0a] border-2 border-[#9812e0]/30 rounded-3xl max-w-sm w-full p-6 animate-scale-in overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute w-64 h-64 bg-[#9812e0] rounded-full blur-3xl opacity-10 -top-32 -right-32 animate-pulse"></div>
          <div className="absolute w-64 h-64 bg-red-500 rounded-full blur-3xl opacity-10 -bottom-32 -left-32 animate-pulse"></div>
        </div>

        <div className="relative z-10">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-rose-600 rounded-2xl blur-2xl opacity-50"></div>
              <div className="relative bg-gradient-to-br from-red-500 to-rose-600 rounded-2xl p-4 shadow-2xl">
                <AlertTriangle className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>

          {/* Title */}
          <h2 className="text-white text-center mb-3 text-2xl font-bold">تحذير: حذف الحساب</h2>

          {/* Message */}
          <p className="text-white/70 text-center mb-6 leading-relaxed">
            هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء.
          </p>

          {/* Warning Box */}
          <div className="bg-gradient-to-r from-red-500/20 to-rose-600/20 backdrop-blur-md rounded-2xl p-4 mb-6 border border-red-500/30">
            <div className="flex items-center justify-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <p className="text-sm text-red-400 font-medium">
                هذا الإجراء لا يمكن التراجع عنه
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 bg-white/10 hover:bg-white/20 text-white rounded-2xl py-4 transition-all border-2 border-white/20 font-bold hover:scale-[1.02] hover:shadow-xl"
            >
              إلغاء
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white rounded-2xl py-4 transition-all flex items-center justify-center gap-2 font-bold hover:scale-[1.02] hover:shadow-2xl hover:shadow-red-500/50"
            >
              <Trash2 className="w-5 h-5" />
              <span>حذف الحساب</span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}