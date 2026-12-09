import { Zap, Droplet, Wind, Construction, PaintBucket, ChevronRight, Star, TrendingUp, ArrowRight } from 'lucide-react';
import { ServiceType } from '../App';
import logoImage from 'figma:asset/587b16f098ad5fb2346ed0f72357912801ca07e8.png';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'electrical' as ServiceType,
      name: 'أعطال الكهرباء',
      icon: Zap,
      gradient: 'from-yellow-400 via-orange-500 to-red-500',
      bgGradient: 'from-yellow-500/20 to-orange-500/20',
      description: 'انقطاع تيار، أعطال مفاتيح، لوحات كهربائية',
      price: 'من 200 ر.س',
      popular: true,
      emoji: '⚡'
    },
    {
      id: 'plumbing' as ServiceType,
      name: 'أعطال السباكة',
      icon: Droplet,
      gradient: 'from-blue-400 via-cyan-500 to-blue-600',
      bgGradient: 'from-blue-500/20 to-cyan-500/20',
      description: 'تسريبات مياه، انسدادات، صيانة صنابير',
      price: 'من 150 ر.س',
      popular: true,
      emoji: '💧'
    },
    {
      id: 'ac-issues' as ServiceType,
      name: 'أعطال التكييف',
      icon: Wind,
      gradient: 'from-sky-400 via-blue-500 to-indigo-600',
      bgGradient: 'from-sky-500/20 to-blue-500/20',
      description: 'توقف التكييف، تسريب فريون، صيانة دورية',
      price: 'من 250 ر.س',
      popular: false,
      emoji: '❄️'
    },
    {
      id: 'construction' as ServiceType,
      name: 'أعطال البناء والتشققات',
      icon: Construction,
      gradient: 'from-gray-400 via-slate-500 to-gray-600',
      bgGradient: 'from-gray-500/20 to-slate-500/20',
      description: 'تشققات جدران، رطوبة، أضرار هيكلية',
      price: 'من 300 ر.س',
      popular: true,
      emoji: '🏗️'
    },
    {
      id: 'paint-carpentry' as ServiceType,
      name: 'الدهان والنجارة',
      icon: PaintBucket,
      gradient: 'from-purple-400 via-pink-500 to-rose-600',
      bgGradient: 'from-purple-500/20 to-pink-500/20',
      description: 'تقشير دهانات، أضرار أبواب، صيانة خشبية',
      price: 'من 200 ر.س',
      popular: false,
      emoji: '🎨'
    },
  ];

  return (
    <div className="min-h-screen bg-[#111827] pb-24" dir="rtl">
      {/* Header with Glassmorphism */}
      <div className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#EA580C] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#FACC15] rounded-full blur-3xl opacity-20 top-16 -left-32"></div>
        </div>

        <div className="relative z-10 px-6 pt-8 pb-12">
          {/* Back Button & Logo */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#EA580C] to-[#FACC15] rounded-2xl flex items-center justify-center p-2 shadow-xl">
                <img src={logoImage} alt="BENINE LARBI SERVICES" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-lg text-white font-bold">اختر نوع العطل</h1>
                <p className="text-[#FACC15] text-xs">حدد الخدمة المطلوبة</p>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 mb-6">
            <input
              type="text"
              placeholder="🔍 ابحث عن خدمة..."
              className="w-full bg-transparent text-white placeholder-white/50 outline-none"
            />
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-3 border border-white/10 text-center">
              <p className="text-2xl text-white font-bold mb-1">5</p>
              <p className="text-xs text-white/60">خدمات متاحة</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-3 border border-white/10 text-center">
              <p className="text-2xl text-[#FACC15] font-bold mb-1">24/7</p>
              <p className="text-xs text-white/60">دعم مستمر</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-3 border border-white/10 text-center">
              <p className="text-2xl text-green-400 font-bold mb-1">98%</p>
              <p className="text-xs text-white/60">رضا العملاء</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="px-6">
        <div className="flex items-center gap-2 mb-6">
          <Star className="w-5 h-5 text-[#FACC15]" />
          <h2 className="text-lg text-white font-bold">الخدمات الأكثر طلباً</h2>
        </div>

        <div className="space-y-4">
          {services.map((service, index) => (
            <button
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className="group w-full bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 hover:border-white/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-[#EA580C]/20 relative overflow-hidden"
            >
              {/* Background Gradient on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl`}></div>
              
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute top-4 left-4 bg-gradient-to-r from-[#FACC15] to-[#EA580C] text-white text-xs px-3 py-1 rounded-full flex items-center gap-1 shadow-lg z-10">
                  <TrendingUp className="w-3 h-3" />
                  <span>الأكثر طلباً</span>
                </div>
              )}

              <div className="relative z-10 flex items-center gap-5">
                {/* Icon */}
                <div className={`w-20 h-20 bg-gradient-to-br ${service.gradient} rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                  <service.icon className="w-10 h-10 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1 text-right">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{service.emoji}</span>
                    <h3 className="text-xl text-white font-bold">{service.name}</h3>
                  </div>
                  <p className="text-sm text-white/70 mb-3 leading-relaxed">{service.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#FACC15] font-bold">{service.price}</span>
                    <div className="flex items-center gap-1 text-white/60 text-sm group-hover:text-white transition-colors">
                      <span>اختر الآن</span>
                      <ArrowRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Help Section */}
        <div className="mt-8 bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-xl rounded-3xl p-6 border border-blue-500/20">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
              <span className="text-2xl">💡</span>
            </div>
            <div className="flex-1">
              <h3 className="text-white font-bold mb-2">بحاجة للمساعدة؟</h3>
              <p className="text-white/70 text-sm mb-3">فريقنا جاهز لمساعدتك في اختيار الخدمة المناسبة</p>
              <button className="text-[#FACC15] text-sm font-medium hover:text-[#EA580C] transition-colors flex items-center gap-1">
                <span>تواصل معنا</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}