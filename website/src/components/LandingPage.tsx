import { ArrowLeft, FileText, Sparkles, Zap, Shield, Download, Star, MessageCircle, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ExternalLink, BookOpen, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import logoImage from 'figma:asset/42ea1ad2d95cd1cb8479d0bdffd706161814c0ad.png';

export function LandingPage() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const testimonials = [
    {
      name: 'أحمد محمد',
      role: 'مهندس برمجيات',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      text: 'خدمة رائعة! حصلت على وظيفة أحلامي بفضل السيرة الذاتية الاحترافية التي صممها التطبيق.',
      rating: 5
    },
    {
      name: 'فاطمة العلي',
      role: 'طالبة دراسات عليا',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      text: 'حصلت على منحة دراسية كاملة! السيرة الذاتية كانت احترافية جداً وأبرزت إنجازاتي الأكاديمية بشكل مثالي.',
      rating: 5
    },
    {
      name: 'خالد السعيد',
      role: 'متطوع دولي',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      text: 'تم قبولي في برنامج تطوع دولي مع منظمة عالمية. التطبيق سهل الاستخدام والنتائج مذهلة!',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logoImage} alt="Logo" className="w-10 h-10 rounded-xl" />
              <div>
                <h2 className="text-lg font-bold text-white">SAHARA BETON ET MULTI SERVICES</h2>
                <p className="text-xs text-white/60">CV Builder</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection('features')} className="text-white/70 hover:text-white transition-colors">
                المميزات
              </button>
              <button onClick={() => scrollToSection('testimonials')} className="text-white/70 hover:text-white transition-colors">
                آراء العملاء
              </button>
              <button onClick={() => scrollToSection('blog')} className="text-white/70 hover:text-white transition-colors">
                المدونة
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-white/70 hover:text-white transition-colors">
                تواصل معنا
              </button>
              <Link 
                to="/app"
                className="px-6 py-2.5 bg-gradient-to-r from-[#9812e0] to-[#7010b0] rounded-xl font-medium hover:shadow-xl hover:shadow-[#9812e0]/50 transition-all flex items-center gap-2"
              >
                دخول التطبيق
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <Link 
              to="/app"
              className="md:hidden px-4 py-2 bg-gradient-to-r from-[#9812e0] to-[#7010b0] rounded-xl text-sm font-medium"
            >
              دخول
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute w-[600px] h-[600px] bg-[#9812e0] rounded-full blur-[150px] opacity-20 -top-48 -right-48 animate-pulse"></div>
          <div className="absolute w-[600px] h-[600px] bg-[#05f224] rounded-full blur-[150px] opacity-20 top-48 -left-48"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                صمم سيرتك الذاتية
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#9812e0] to-[#05f224]">
                  الاحترافية بسهولة
                </span>
              </h1>
              <p className="text-xl text-white/70 mb-8 leading-relaxed">
                أداة ذكية ومتطورة لإنشاء سير ذاتية احترافية تناسب جميع احتياجاتك. من التقديم على الوظائف إلى المنح الدراسية والبرامج الدولية.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/app"
                  className="px-8 py-4 bg-gradient-to-r from-[#9812e0] to-[#7010b0] rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-[#9812e0]/50 transition-all flex items-center justify-center gap-2 group"
                >
                  ابدأ الآن مجاناً
                  <ArrowLeft className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button 
                  onClick={() => scrollToSection('features')}
                  className="px-8 py-4 bg-white/5 border border-white/20 rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
                >
                  اعرف المزيد
                </button>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#05f224] mb-1">5+</div>
                  <div className="text-sm text-white/60">أنواع سيرة ذاتية</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#05f224] mb-1">1000+</div>
                  <div className="text-sm text-white/60">مستخدم راضٍ</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#05f224] mb-1">24/7</div>
                  <div className="text-sm text-white/60">دعم مستمر</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#9812e0] rounded-2xl flex items-center justify-center shadow-xl">
                  <FileText className="w-10 h-10 text-white" />
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=600&fit=crop"
                  alt="CV Preview"
                  className="rounded-2xl shadow-2xl w-full"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              لماذا تختار
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9812e0] to-[#05f224]"> تطبيقنا؟</span>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              مجموعة من المميزات الفريدة التي تجعل إنشاء سيرتك الذاتية أمراً سهلاً واحترافياً
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: '5 أنواع من السير الذاتية',
                description: 'سيرة ذاتية للعمل، المنح الدراسية، التطوع الدولي، الأكاديمية، والتدريب',
                color: 'from-[#9812e0] to-[#7010b0]'
              },
              {
                icon: Zap,
                title: 'سريع وسهل الاستخدام',
                description: 'واجهة بسيطة وسلسة تمكنك من إنشاء سيرتك الذاتية في دقائق معدودة',
                color: 'from-[#7010b0] to-[#05f224]'
              },
              {
                icon: Shield,
                title: 'آمن وموثوق',
                description: 'بياناتك محفوظة بأمان تام مع إمكانية الوصول إليها في أي وقت',
                color: 'from-[#05f224] to-[#04d920]'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/20 hover:border-[#9812e0]/50 transition-all hover:scale-105 group"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-white/70 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-[#9812e0]/10 to-[#05f224]/10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Download className="w-16 h-16 text-[#05f224] mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              جاهز للبدء؟
            </h2>
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              انضم إلى آلاف المستخدمين الذين حققوا أهدافهم المهنية والأكاديمية مع تطبيقنا
            </p>
            <Link 
              to="/app"
              className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#9812e0] to-[#7010b0] rounded-xl font-bold text-xl hover:shadow-2xl hover:shadow-[#9812e0]/50 transition-all"
            >
              ابدأ الآن
              <ArrowLeft className="w-6 h-6" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              آراء
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9812e0] to-[#05f224]"> عملائنا</span>
            </h2>
            <p className="text-xl text-white/70">
              اكتشف تجارب المستخدمين الناجحة مع تطبيقنا
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/20"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-lg font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-white/60">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#05f224] text-[#05f224]" />
                  ))}
                </div>
                <p className="text-white/80 leading-relaxed">{testimonial.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section id="blog" className="py-20 px-6 bg-gradient-to-br from-[#9812e0]/5 to-[#05f224]/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              مدونة
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9812e0] to-[#05f224]"> التقنية</span>
            </h2>
            <p className="text-xl text-white/70 mb-8">
              مقالات تقنية شاملة عن البرمجة والتطوير
            </p>
            <Link 
              to="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#9812e0] to-[#7010b0] rounded-xl font-medium hover:shadow-xl hover:shadow-[#9812e0]/50 transition-all"
            >
              <BookOpen className="w-5 h-5" />
              عرض جميع المقالات
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'دليل شامل لبناء تطبيقات الويب الحديثة',
                excerpt: 'تعرف على أفضل الممارسات والأدوات المستخدمة في تطوير تطبيقات الويب باستخدام React وTypeScript',
                image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop',
                slug: 'modern-web-apps-guide'
              },
              {
                title: 'كيف تبني سيرة ذاتية احترافية تجذب الشركات',
                excerpt: 'نصائح وإرشادات عملية لإنشاء سيرة ذاتية متميزة تساعدك في الحصول على وظيفتك المثالية',
                image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=600&fit=crop',
                slug: 'professional-cv-guide'
              },
              {
                title: 'أفضل ممارسات تطوير تطبيقات الويب التفاعلية',
                excerpt: 'استكشف أحدث التقنيات والأدوات لبناء تطبيقات ويب سريعة وتفاعلية في 2026',
                image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
                slug: 'interactive-web-apps-best-practices'
              }
            ].map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link 
                  to={`/blog/${post.slug}`}
                  className="block bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/20 hover:border-[#9812e0]/50 transition-all hover:scale-105 group"
                >
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-[#05f224] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-2 text-[#9812e0] font-medium group-hover:gap-3 transition-all">
                      اقرأ المزيد
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              تواصل
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9812e0] to-[#05f224]"> معنا</span>
            </h2>
            <p className="text-xl text-white/70">
              نحن هنا للإجابة على جميع استفساراتك
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-start gap-4 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                <div className="w-12 h-12 bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">البريد الإلكتروني</h3>
                  <a href="mailto:info@saharabetonetmultiservices.site" className="text-white/70 hover:text-[#05f224] transition-colors">
                    info@saharabetonetmultiservices.site
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                <div className="w-12 h-12 bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">الهاتف</h3>
                  <a href="tel:+966500000000" className="text-white/70 hover:text-[#05f224] transition-colors">
                    +966 50 000 0000
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                <div className="w-12 h-12 bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">العنوان</h3>
                  <p className="text-white/70">
                    المملكة العربية السعودية
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#9812e0]/10 to-[#05f224]/10 backdrop-blur-xl rounded-2xl p-6 border border-[#9812e0]/30">
                <h3 className="text-lg font-bold mb-4">تابعنا على وسائل التواصل</h3>
                <div className="flex gap-3">
                  <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#9812e0] transition-all">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#9812e0] transition-all">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#9812e0] transition-all">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#9812e0] transition-all">
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <form className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/20 space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">الاسم الكامل</label>
                  <input 
                    type="text"
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/40 focus:border-[#9812e0] focus:outline-none transition-colors"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">البريد الإلكتروني</label>
                  <input 
                    type="email"
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/40 focus:border-[#9812e0] focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">الرسالة</label>
                  <textarea 
                    rows={5}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/40 focus:border-[#9812e0] focus:outline-none transition-colors resize-none"
                    placeholder="اكتب رسالتك هنا..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#9812e0] to-[#7010b0] rounded-xl font-bold hover:shadow-xl hover:shadow-[#9812e0]/50 transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  إرسال الرسالة
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logoImage} alt="Logo" className="w-10 h-10 rounded-xl" />
                <div>
                  <h3 className="font-bold text-white">SAHARA BETON ET MULTI SERVICES</h3>
                  <p className="text-xs text-white/60">CV Builder</p>
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed">
                منصة احترافية لإنشاء سير ذاتية متميزة تساعدك في تحقيق أهدافك المهنية والأكاديمية.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><button onClick={() => scrollToSection('features')} className="hover:text-[#05f224] transition-colors">المميزات</button></li>
                <li><button onClick={() => scrollToSection('testimonials')} className="hover:text-[#05f224] transition-colors">آراء العملاء</button></li>
                <li><Link to="/blog" className="hover:text-[#05f224] transition-colors">المدونة</Link></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-[#05f224] transition-colors">تواصل معنا</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">خدماتنا</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><Link to="/app" className="hover:text-[#05f224] transition-colors">سيرة ذاتية للعمل</Link></li>
                <li><Link to="/app" className="hover:text-[#05f224] transition-colors">سيرة ذاتية للمنح</Link></li>
                <li><Link to="/app" className="hover:text-[#05f224] transition-colors">سيرة ذاتية للتطوع</Link></li>
                <li><Link to="/app" className="hover:text-[#05f224] transition-colors">سيرة ذاتية أكاديمية</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">الشريك التقني</h4>
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-xl border border-white/20 hover:border-[#9812e0]/50 transition-all group"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">H</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-white group-hover:text-[#05f224] transition-colors">
                    Hoska Dev
                  </div>
                  <div className="text-xs text-white/60">
                    Web Development
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-[#05f224] transition-colors" />
              </a>
              <p className="text-white/60 text-xs mt-3 leading-relaxed">
                تم التطوير بواسطة 
                <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors"> Hoska Dev</a>
                ، شركة مخصصة في تطوير تطبيقات الويب الحديثة.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 text-center text-white/60 text-sm">
            <p>جميع الحقوق محفوظة © 2026 SAHARA BETON ET MULTI SERVICES</p>
            <p className="mt-2">
              طوّر بواسطة 
              <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors"> Hoska Dev</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}