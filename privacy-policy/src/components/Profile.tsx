import { User as UserIcon, Settings, HelpCircle, FileText, Shield, LogOut, ChevronLeft, Mail, Phone, MapPin, Calendar, Camera, Trash2, Edit, Award, Star, TrendingUp, Sparkles } from 'lucide-react';
import { User } from '../App';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onDeleteAccount: () => void;
  onAccountInfo: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function Profile({ user, onLogout, onDeleteAccount, onAccountInfo, onHelp, onPrivacy, onTerms }: ProfileProps) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24" dir="rtl">
      {/* Header with Profile Card */}
      <div className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#9812e0] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#05f224] rounded-full blur-3xl opacity-20 top-32 -left-32"></div>
        </div>

        <div className="relative z-10 px-6 pt-8 pb-12">
          {/* Profile Header */}
          <div className="text-center mb-8">
            <div className="relative inline-block mb-6">
              {/* Avatar with Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#9812e0] to-[#05f224] rounded-full blur-2xl opacity-50"></div>
              <div className="relative">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.name}
                    className="w-32 h-32 rounded-full border-4 border-white/20 shadow-2xl object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iNjQiIGZpbGw9InVybCgjZ3JhZGllbnQpIi8+CjxjaXJjbGUgY3g9IjY0IiBjeT0iNDgiIHI9IjI0IiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC44Ii8+CjxwYXRoIGQ9Ik0yNCA5NkMyNCA3OS40MzE1IDM3LjQzMTUgNjYgNTQgNjZINzRDOTAuNTY4NSA2NiAxMDQgNzkuNDMxNSAxMDQgOTZWMTI4SDI0Vjk2WiIgZmlsbD0id2hpdGUiIG9wYWNpdHk9IjAuOCIvPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudCIgeDE9IjAiIHkxPSIwIiB4Mj0iMTI4IiB5Mj0iMTI4IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiM5ODEyZTAiLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMDVmMjI0Ii8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPC9zdmc+';
                    }}
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full border-4 border-white/20 shadow-2xl bg-gradient-to-br from-[#9812e0] to-[#05f224] flex items-center justify-center">
                    <UserIcon className="w-16 h-16 text-white" />
                  </div>
                )}
                <button className="absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-br from-[#9812e0] to-[#05f224] rounded-full flex items-center justify-center shadow-xl border-4 border-[#0a0a0a] hover:scale-110 transition-transform">
                  <Camera className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>

            {/* User Info */}
            <h1 className="text-3xl text-white font-bold mb-2">{user.name}</h1>
            <p className="text-[#FACC15] text-sm mb-4">{user.email}</p>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FACC15]/20 to-[#EA580C]/20 border border-[#FACC15]/30 rounded-full px-4 py-2">
              <Award className="w-5 h-5 text-[#FACC15]" />
              <span className="text-white font-medium">عميل مميز</span>
              <Star className="w-5 h-5 text-[#FACC15] fill-[#FACC15]" />
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 text-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-lg">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <p className="text-2xl text-white font-bold mb-1">12</p>
              <p className="text-xs text-white/60">بلاغ</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 text-center">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <p className="text-2xl text-white font-bold mb-1">98%</p>
              <p className="text-xs text-white/60">تقييم</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 text-center">
              <div className="w-10 h-10 bg-gradient-to-br from-[#FACC15] to-[#EA580C] rounded-xl flex items-center justify-center mx-auto mb-2 shadow-lg">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <p className="text-2xl text-white font-bold mb-1">6</p>
              <p className="text-xs text-white/60">أشهر</p>
            </div>
          </div>
        </div>
      </div>

      {/* Account Section */}
      <div className="px-6 mb-6">
        <h2 className="text-lg text-white font-bold mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5 text-[#FACC15]" />
          <span>إدارة الحساب</span>
        </h2>
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden">
          <button
            onClick={onAccountInfo}
            className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <UserIcon className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <p className="text-white font-medium">معلومات الحساب</p>
                <p className="text-xs text-white/60">تعديل البيانات الشخصية</p>
              </div>
            </div>
            <ChevronLeft className="w-5 h-5 text-white/40 group-hover:text-[#FACC15] group-hover:-translate-x-1 transition-all" />
          </button>
        </div>
      </div>

      {/* Support Section */}
      <div className="px-6 mb-6">
        <h2 className="text-lg text-white font-bold mb-4 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#FACC15]" />
          <span>الدعم والمساعدة</span>
        </h2>
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden">
          <button
            onClick={onHelp}
            className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-all group border-b border-white/10"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <HelpCircle className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <p className="text-white font-medium">مركز المساعدة</p>
                <p className="text-xs text-white/60">الأسئلة الشائعة والدعم</p>
              </div>
            </div>
            <ChevronLeft className="w-5 h-5 text-white/40 group-hover:text-[#FACC15] group-hover:-translate-x-1 transition-all" />
          </button>

          <button
            onClick={onPrivacy}
            className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-all group border-b border-white/10"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <p className="text-white font-medium">سياسة الخصوصية</p>
                <p className="text-xs text-white/60">كيف نحمي بياناتك</p>
              </div>
            </div>
            <ChevronLeft className="w-5 h-5 text-white/40 group-hover:text-[#FACC15] group-hover:-translate-x-1 transition-all" />
          </button>

          <button
            onClick={onTerms}
            className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <p className="text-white font-medium">الشروط والأحكام</p>
                <p className="text-xs text-white/60">قواعد استخدام الخدمة</p>
              </div>
            </div>
            <ChevronLeft className="w-5 h-5 text-white/40 group-hover:text-[#FACC15] group-hover:-translate-x-1 transition-all" />
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="px-6">
        <h2 className="text-lg text-white font-bold mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-red-400" />
          <span>المنطقة الخطرة</span>
        </h2>
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden">
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-all group border-b border-white/10"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <LogOut className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <p className="text-white font-medium">تسجيل الخروج</p>
                <p className="text-xs text-white/60">الخروج من الحساب</p>
              </div>
            </div>
            <ChevronLeft className="w-5 h-5 text-white/40 group-hover:text-[#FACC15] group-hover:-translate-x-1 transition-all" />
          </button>

          <button
            onClick={onDeleteAccount}
            className="w-full flex items-center justify-between p-4 hover:bg-red-500/10 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-rose-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Trash2 className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <p className="text-red-400 font-medium">حذف الحساب</p>
                <p className="text-xs text-red-400/60">حذف نهائي للحساب والبيانات</p>
              </div>
            </div>
            <ChevronLeft className="w-5 h-5 text-red-400/40 group-hover:text-red-400 group-hover:-translate-x-1 transition-all" />
          </button>
        </div>
      </div>

      {/* App Version */}
      <div className="px-6 mt-8 text-center">
        <p className="text-white/40 text-sm">SAHARA BETON ET MULTI SERVICES</p>
        <p className="text-white/30 text-xs">الإصدار 1.0.0</p>
      </div>
    </div>
  );
}