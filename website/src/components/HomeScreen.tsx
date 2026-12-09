import { FileText, FolderOpen, User, Sparkles, ShoppingBag, Briefcase } from 'lucide-react';
import { CVData } from '../App';

interface HomeScreenProps {
  onBuildCV: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  cvData: CVData[];
  logo: string;
}

export function HomeScreen({ onBuildCV, onViewHistory, onViewProfile, cvData, logo }: HomeScreenProps) {
  const totalOrders = cvData.length;

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24" dir="rtl">
      {/* Header with Gradient */}
      <div className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#9812e0] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#05f224] rounded-full blur-3xl opacity-20 top-32 -left-32"></div>
        </div>

        <div className="relative z-10 px-6 pt-8 pb-8">
          {/* Logo and Title */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <img 
                src={logo} 
                alt="SAHARA BETON Logo" 
                className="w-16 h-16 rounded-2xl shadow-2xl"
              />
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-[#9812e0] to-[#05f224] bg-clip-text text-transparent">
                  SAHARA BETON ET MULTI SERVICES
                </h1>
                <p className="text-white/60 text-sm">كاتب السيرة الذاتية الاحترافي</p>
              </div>
            </div>
            <button 
              onClick={onViewProfile}
              className="w-12 h-12 bg-gradient-to-br from-[#9812e0] to-[#05f224] rounded-2xl flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
            >
              <User className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Welcome Card */}
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-2xl flex items-center justify-center">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl text-white font-bold mb-1">مرحباً بك!</h2>
                <p className="text-white/70 text-sm leading-relaxed">
                  اطلب الخدمة التي تحتاجها وسنكون سعداء بخدمتك
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/5 rounded-xl p-3 border border-white/10 text-center">
                <div className="text-2xl font-bold text-[#05f224]">{totalOrders}</div>
                <div className="text-white/60 text-xs mt-1">طلباتي</div>
              </div>
              <div className="bg-white/5 rounded-xl p-3 border border-white/10 text-center">
                <div className="text-2xl font-bold text-[#9812e0]">5</div>
                <div className="text-white/60 text-xs mt-1">خدمات متاحة</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="px-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-[#9812e0] to-[#05f224] rounded-xl flex items-center justify-center">
            <ShoppingBag className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-white font-bold text-xl">خدماتنا</h3>
        </div>

        <p className="text-white/60 text-sm mb-6 leading-relaxed">
          نقدم لك أفضل الخدمات الاحترافية لتلبية احتياجاتك
        </p>
      </div>

      {/* Available Services */}
      <div className="px-6 space-y-4">
        {/* CV Writing Service */}
        <button
          onClick={onBuildCV}
          className="w-full group"
        >
          <div className="bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:shadow-[#9812e0]/50 transition-all hover:scale-[1.02] active:scale-[0.98]">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1 text-right">
                <h3 className="text-xl text-white font-bold mb-1">كتابة السيرة الذاتية</h3>
                <p className="text-white/80 text-sm">احصل على سيرة ذاتية احترافية</p>
              </div>
            </div>

            <div className="bg-white/10 rounded-xl p-4 mb-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center">
                  <div className="text-white/60 text-xs mb-1">المدة</div>
                  <div className="text-white font-bold text-sm">15-30 دقيقة</div>
                </div>
                <div className="text-center">
                  <div className="text-white/60 text-xs mb-1">السعر</div>
                  <div className="text-[#05f224] font-bold text-sm">حسب النوع</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#05f224] rounded-full animate-pulse"></div>
                <span className="text-white/80 text-xs">متاحة الآن</span>
              </div>
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all">
                <span className="text-white text-xl">←</span>
              </div>
            </div>
          </div>
        </button>

        {/* Coming Soon Services */}
        <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-2xl p-6 border border-white/10 opacity-60">
          <div className="flex items-center gap-4 mb-3">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
              <Briefcase className="w-8 h-8 text-white/40" />
            </div>
            <div className="flex-1 text-right">
              <h3 className="text-lg text-white font-bold mb-1">خدمات أخرى</h3>
              <p className="text-white/60 text-sm">قريباً...</p>
            </div>
          </div>
          <div className="bg-[#9812e0]/20 rounded-xl px-4 py-2 text-center">
            <span className="text-[#9812e0] text-xs font-bold">قريباً سنضيف المزيد من الخدمات</span>
          </div>
        </div>
      </div>

      {/* My Orders Button */}
      <div className="px-6 mt-6">
        <button
          onClick={onViewHistory}
          className="w-full group"
        >
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/20 hover:border-[#05f224]/50 transition-all hover:scale-[1.02] active:scale-[0.98]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#05f224] to-[#04d920] rounded-2xl flex items-center justify-center shadow-lg">
                  <FolderOpen className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <h3 className="text-lg text-white font-bold mb-1">طلباتي</h3>
                  <p className="text-white/60 text-sm">عرض جميع الطلبات السابقة</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {totalOrders > 0 && (
                  <div className="w-7 h-7 bg-[#05f224] rounded-full flex items-center justify-center">
                    <span className="text-[#0a0a0a] text-xs font-bold">{totalOrders}</span>
                  </div>
                )}
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-[#05f224]/20 transition-all">
                  <span className="text-white/50 group-hover:text-[#05f224] text-xl transition-colors">←</span>
                </div>
              </div>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}