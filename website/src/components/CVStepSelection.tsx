import { Briefcase, GraduationCap, Globe, BookOpen, Laptop, ShoppingBag, Clock, DollarSign } from 'lucide-react';
import { CVStepType } from '../App';

interface CVStepSelectionProps {
  onSelectStep: (step: CVStepType) => void;
}

const services = [
  {
    id: 'work-cv' as CVStepType,
    title: 'سيرة ذاتية للعمل',
    description: 'سيرة ذاتية احترافية مصممة خصيصاً للتقديم على الوظائف والمناصب المهنية',
    icon: Briefcase,
    gradient: 'from-[#9812e0] to-[#7010b0]',
    duration: '15-20 دقيقة',
    price: '50 ريال',
    features: ['خبرات عملية', 'مهارات مهنية', 'شهادات وإنجازات']
  },
  {
    id: 'scholarship-cv' as CVStepType,
    title: 'سيرة ذاتية للمنح الدراسية',
    description: 'سيرة ذاتية أكاديمية مميزة تركز على الإنجازات الدراسية والبحثية للحصول على المنح',
    icon: GraduationCap,
    gradient: 'from-[#7010b0] to-[#9812e0]',
    duration: '20-25 دقيقة',
    price: '60 ريال',
    features: ['إنجازات أكاديمية', 'أبحاث ومشاريع', 'رسالة تحفيزية']
  },
  {
    id: 'volunteer-cv' as CVStepType,
    title: 'سيرة ذاتية للتطوع في الخارج',
    description: 'سيرة ذاتية تبرز خبرات التطوع والمهارات الإنسانية للعمل مع المنظمات الدولية',
    icon: Globe,
    gradient: 'from-[#9812e0] to-[#05f224]',
    duration: '15-20 دقيقة',
    price: '55 ريال',
    features: ['خبرات تطوعية', 'مهارات إنسانية', 'لغات واهتمامات']
  },
  {
    id: 'academic-cv' as CVStepType,
    title: 'سيرة ذاتية أكاديمية',
    description: 'سيرة ذاتية متخصصة للباحثين وأعضاء هيئة التدريس والبرامج الأكاديمية',
    icon: BookOpen,
    gradient: 'from-[#05f224] to-[#04d920]',
    duration: '25-30 دقيقة',
    price: '70 ريال',
    features: ['منشورات وأبحاث', 'خبرة تدريسية', 'مؤتمرات وورش']
  },
  {
    id: 'internship-cv' as CVStepType,
    title: 'سيرة ذاتية للتدريب',
    description: 'سيرة ذاتية للطلاب وحديثي التخرج للتقديم على برامج التدريب والتعاون',
    icon: Laptop,
    gradient: 'from-[#7010b0] to-[#05f224]',
    duration: '10-15 دقيقة',
    price: '40 ريال',
    features: ['مهارات أساسية', 'مشاريع طلابية', 'دورات تدريبية']
  }
];

export function CVStepSelection({ onSelectStep }: CVStepSelectionProps) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24" dir="rtl">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#9812e0] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#05f224] rounded-full blur-3xl opacity-20 top-32 -left-32"></div>
        </div>

        <div className="relative z-10 px-6 pt-8 pb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#9812e0] to-[#05f224] rounded-2xl flex items-center justify-center shadow-xl">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl text-white font-bold">خدمات كتابة السيرة الذاتية</h1>
              <p className="text-white/60 text-sm">اختر نوع السيرة المناسب لك</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/20">
            <p className="text-white/80 text-sm leading-relaxed">
              📋 نقدم لك أنواع مختلفة من السير الذاتية المصممة بشكل احترافي حسب احتياجاتك. اختر النوع الذي يناسب هدفك.
            </p>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="px-6 space-y-4">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => onSelectStep(service.id)}
            className="w-full group"
          >
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 hover:border-[#9812e0]/50 transition-all hover:shadow-2xl hover:shadow-[#9812e0]/30 hover:scale-[1.02] active:scale-[0.98] overflow-hidden">
              {/* Header Section */}
              <div className="p-6 pb-4">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center shadow-xl flex-shrink-0`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>

                  <div className="flex-1 text-right">
                    <h3 className="text-xl text-white font-bold mb-2 group-hover:text-[#05f224] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {service.features.map((feature, index) => (
                    <div key={index} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full">
                      <span className="text-white/70 text-xs">✓ {feature}</span>
                    </div>
                  ))}
                </div>

                {/* Info Row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#05f224]" />
                      <span className="text-white/70 text-sm">{service.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-[#05f224]" />
                      <span className="text-[#05f224] text-sm font-bold">{service.price}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[#05f224] text-sm font-medium group-hover:gap-3 transition-all">
                    <span>اطلب الآن</span>
                    <span>←</span>
                  </div>
                </div>
              </div>

              {/* Status Badge */}
              <div className="bg-gradient-to-r from-[#05f224]/20 to-[#04d920]/20 border-t border-[#05f224]/30 px-6 py-3">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-[#05f224] rounded-full animate-pulse"></div>
                  <span className="text-[#05f224] text-xs font-bold">متاح الآن - خدمة فورية</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Info Banner */}
      <div className="px-6 mt-6">
        <div className="bg-gradient-to-r from-[#9812e0]/20 to-[#05f224]/20 border border-[#9812e0]/30 rounded-2xl p-6">
          <h4 className="text-white font-bold mb-2 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#05f224]" />
            لماذا تختار خدماتنا؟
          </h4>
          <ul className="space-y-2 text-white/70 text-sm leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-[#05f224] mt-0.5">✓</span>
              <span>قوالب احترافية مصممة حسب معايير التوظيف العالمية</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#05f224] mt-0.5">✓</span>
              <span>تنسيق تلقائي وتنظيم محترف للمعلومات</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#05f224] mt-0.5">✓</span>
              <span>إمكانية التحميل والمشاركة بصيغ متعددة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#05f224] mt-0.5">✓</span>
              <span>حفظ تلقائي وإمكانية التعديل في أي وقت</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}