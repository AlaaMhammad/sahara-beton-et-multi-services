import { FileText, FolderOpen, User, Sparkles, ShoppingBag, Briefcase, GraduationCap, Globe, BookOpen, Zap, CheckCircle, TrendingUp, Users, Award, Clock, Shield, Star, ChevronLeft, MessageCircle, HeadphonesIcon } from 'lucide-react';
import { CVData } from '../App';
import { motion } from 'motion/react';

interface HomeScreenProps {
  onBuildCV: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  cvData: CVData[];
  logo: string;
}

export function HomeScreen({ onBuildCV, onViewHistory, onViewProfile, cvData, logo }: HomeScreenProps) {
  const totalOrders = cvData.length;

  const services = [
    {
      title: 'سيرة ذاتية للعمل',
      description: 'سيرة ذاتية احترافية للحصول على وظيفتك المثالية',
      price: '50 ريال',
      icon: Briefcase,
      gradient: 'from-[#9812e0] to-[#7010b0]',
      features: ['تصميم احترافي', 'محتوى مميز', 'تسليم سريع']
    },
    {
      title: 'سيرة ذاتية للمنح الدراسية',
      description: 'سيرة ذاتية أكاديمية للمنح والبرامج الدراسية',
      price: '60 ريال',
      icon: GraduationCap,
      gradient: 'from-[#7010b0] to-[#9812e0]',
      features: ['محتوى أكاديمي', 'إبراز الإنجازات', 'صيغة معتمدة']
    },
    {
      title: 'سيرة ذاتية للتطوع',
      description: 'سيرة ذاتية مخصصة لفرص التطوع في الخارج',
      price: '55 ريال',
      icon: Globe,
      gradient: 'from-[#05f224] to-[#04d920]',
      features: ['نموذج دولي', 'مهارات تطوعية', 'خبرات مميزة']
    },
    {
      title: 'سيرة ذاتية أكاديمية',
      description: 'سيرة ذاتية للباحثين والأكاديميين',
      price: '70 ريال',
      icon: BookOpen,
      gradient: 'from-[#9812e0] to-[#05f224]',
      features: ['منشورات علمية', 'أبحاث', 'شهادات']
    },
    {
      title: 'سيرة ذاتية للتدريب',
      description: 'سيرة ذاتية للحصول على فرص التدريب',
      price: '40 ريال',
      icon: Zap,
      gradient: 'from-[#05f224] to-[#9812e0]',
      features: ['نموذج مبسط', 'مهارات أساسية', 'سعر مناسب']
    }
  ];

  const stats = [
    { number: '2500+', label: 'عميل سعيد', icon: Users },
    { number: '99%', label: 'رضا العملاء', icon: Star },
    { number: '5', label: 'أنواع خدمات', icon: Award },
    { number: '24/7', label: 'دعم متواصل', icon: HeadphonesIcon }
  ];

  const features = [
    {
      icon: CheckCircle,
      title: 'جودة عالية',
      description: 'سير ذاتية احترافية تلبي المعايير الدولية'
    },
    {
      icon: Clock,
      title: 'تسليم سريع',
      description: 'احصل على سيرتك الذاتية في أقل من 30 دقيقة'
    },
    {
      icon: Shield,
      title: 'أمان وخصوصية',
      description: 'بياناتك محمية بأعلى معايير الأمان'
    },
    {
      icon: TrendingUp,
      title: 'أسعار منافسة',
      description: 'خدمات احترافية بأسعار معقولة'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'اختر نوع السيرة',
      description: 'حدد نوع السيرة الذاتية المناسب لاحتياجك'
    },
    {
      number: '02',
      title: 'أدخل بياناتك',
      description: 'املأ النموذج بمعلوماتك الشخصية والمهنية'
    },
    {
      number: '03',
      title: 'اطلب الخدمة',
      description: 'أرسل طلبك وسنبدأ العمل فوراً'
    },
    {
      number: '04',
      title: 'استلم سيرتك',
      description: 'احصل على سيرتك الذاتية جاهزة للاستخدام'
    }
  ];

  const testimonials = [
    {
      name: 'أحمد محمد',
      role: 'مهندس برمجيات',
      rating: 5,
      text: 'خدمة رائعة! حصلت على سيرة ذاتية احترافية ساعدتني في الحصول على وظيفة أحلامي'
    },
    {
      name: 'فاطمة علي',
      role: 'طالبة دراسات عليا',
      rating: 5,
      text: 'السيرة الذاتية الأكاديمية التي حصلت عليها ساعدتني في الحصول على منحة دراسية'
    },
    {
      name: 'خالد سعيد',
      role: 'محاسب',
      rating: 5,
      text: 'سعر مناسب وجودة عالية. أنصح بشدة!'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24" dir="rtl">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute w-[500px] h-[500px] bg-[#9812e0] rounded-full blur-3xl opacity-20 -top-40 -right-40 animate-pulse"></div>
          <div className="absolute w-[500px] h-[500px] bg-[#05f224] rounded-full blur-3xl opacity-20 top-40 -left-40 animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute w-[300px] h-[300px] bg-[#7010b0] rounded-full blur-3xl opacity-10 bottom-0 right-1/3 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 px-6 pt-8 pb-12">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <motion.img 
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                src={logo} 
                alt="SAHARA BETON ET MULTI SERVICES Logo" 
                className="w-16 h-16 rounded-2xl shadow-2xl"
              />
              <div>
                <motion.h1 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-2xl font-bold bg-gradient-to-r from-[#9812e0] to-[#05f224] bg-clip-text text-transparent"
                >
                  SAHARA BETON ET MULTI SERVICES
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-white/60 text-sm"
                >
                  خدمات كتابة السير الذاتية الاحترافية
                </motion.p>
              </div>
            </div>
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onViewProfile}
              className="w-12 h-12 bg-gradient-to-br from-[#9812e0] to-[#05f224] rounded-2xl flex items-center justify-center shadow-xl"
            >
              <User className="w-6 h-6 text-white" />
            </motion.button>
          </div>

          {/* Hero Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl mb-6"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-14 h-14 bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-2xl flex items-center justify-center">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl text-white font-bold mb-2">مرحباً بك في منصتنا!</h2>
                <p className="text-white/70 text-sm leading-relaxed">
                  نساعدك في إنشاء سيرة ذاتية احترافية تبرز مهاراتك وخبراتك
                </p>
              </div>
            </div>

            {/* Quick Action */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onBuildCV}
              className="w-full bg-gradient-to-r from-[#9812e0] to-[#7010b0] rounded-2xl p-4 flex items-center justify-between group shadow-xl hover:shadow-2xl hover:shadow-[#9812e0]/50 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-white font-bold text-lg">ابدأ الآن</div>
                  <div className="text-white/80 text-xs">اطلب سيرتك الذاتية</div>
                </div>
              </div>
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all">
                <ChevronLeft className="w-5 h-5 text-white" />
              </div>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="px-6 mb-12">
        <div className="grid grid-cols-4 gap-3">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center"
            >
              <stat.icon className="w-6 h-6 text-[#05f224] mx-auto mb-2" />
              <div className="text-xl font-bold text-white mb-1">{stat.number}</div>
              <div className="text-white/60 text-[10px]">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Services Section */}
      <div className="px-6 mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-[#9812e0] to-[#05f224] rounded-2xl flex items-center justify-center shadow-lg">
            <ShoppingBag className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-white font-bold text-2xl">خدماتنا الاحترافية</h3>
            <p className="text-white/60 text-sm">اختر الخدمة المناسبة لك</p>
          </div>
        </motion.div>

        <div className="space-y-4">
          {services.map((service, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              onClick={onBuildCV}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full group"
            >
              <div className={`bg-gradient-to-br ${service.gradient} rounded-2xl p-5 shadow-xl hover:shadow-2xl transition-all`}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1 text-right">
                    <h3 className="text-xl text-white font-bold mb-1">{service.title}</h3>
                    <p className="text-white/80 text-sm mb-2">{service.description}</p>
                    <div className="inline-block bg-white/20 rounded-lg px-3 py-1">
                      <span className="text-white font-bold text-sm">{service.price}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {service.features.map((feature, i) => (
                    <div key={i} className="bg-white/10 rounded-lg px-3 py-1">
                      <span className="text-white/90 text-xs">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* How It Works Section */}
      <div className="px-6 mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h3 className="text-white font-bold text-2xl mb-2">كيف تعمل الخدمة؟</h3>
          <p className="text-white/60 text-sm">أربع خطوات بسيطة للحصول على سيرتك الذاتية</p>
        </motion.div>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-[#9812e0] to-[#05f224] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <span className="text-white font-bold text-lg">{step.number}</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-bold text-lg mb-1">{step.title}</h4>
                  <p className="text-white/70 text-sm">{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="px-6 mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h3 className="text-white font-bold text-2xl mb-2">لماذا نحن؟</h3>
          <p className="text-white/60 text-sm">مميزات تجعلنا الخيار الأفضل</p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10 text-center"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#9812e0] to-[#05f224] rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-white font-bold text-sm mb-2">{feature.title}</h4>
              <p className="text-white/60 text-xs leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="px-6 mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h3 className="text-white font-bold text-2xl mb-2">آراء العملاء</h3>
          <p className="text-white/60 text-sm">ماذا يقول عملاؤنا عنا؟</p>
        </motion.div>

        <div className="space-y-4">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + index * 0.1 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#9812e0] to-[#05f224] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{testimonial.name.charAt(0)}</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-bold text-sm">{testimonial.name}</h4>
                  <p className="text-white/60 text-xs">{testimonial.role}</p>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#05f224] fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">{testimonial.text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* My Orders Section */}
      <div className="px-6 mb-8 pb-8">
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onViewHistory}
          className="w-full group"
        >
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/20 hover:border-[#05f224]/50 transition-all shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-[#05f224] to-[#04d920] rounded-2xl flex items-center justify-center shadow-lg">
                  <FolderOpen className="w-7 h-7 text-white" />
                </div>
                <div className="text-right">
                  <h3 className="text-xl text-white font-bold mb-1">طلباتي</h3>
                  <p className="text-white/60 text-sm">عرض جميع الطلبات السابقة</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {totalOrders > 0 && (
                  <div className="w-8 h-8 bg-[#05f224] rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-[#0a0a0a] text-sm font-bold">{totalOrders}</span>
                  </div>
                )}
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-[#05f224]/20 transition-all">
                  <ChevronLeft className="text-white/50 group-hover:text-[#05f224] w-5 h-5 transition-colors" />
                </div>
              </div>
            </div>
          </div>
        </motion.button>
      </div>

      {/* CTA Section */}
      <div className="px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-3xl p-6 text-center shadow-2xl"
        >
          <MessageCircle className="w-12 h-12 text-white mx-auto mb-4" />
          <h3 className="text-white font-bold text-xl mb-2">هل لديك استفسار؟</h3>
          <p className="text-white/80 text-sm mb-4 leading-relaxed">
            فريقنا جاهز لمساعدتك على مدار الساعة
          </p>
          <div className="inline-block bg-white/20 rounded-xl px-4 py-2">
            <span className="text-white font-bold text-sm">تواصل معنا الآن</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}