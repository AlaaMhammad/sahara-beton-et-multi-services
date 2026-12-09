import { Link } from 'react-router';
import { ArrowRight, BookOpen, Clock, User, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import logoImage from 'figma:asset/42ea1ad2d95cd1cb8479d0bdffd706161814c0ad.png';

export function BlogPage() {
  const posts = [
    {
      title: 'دليل شامل لبناء تطبيقات الويب الحديثة باستخدام React وTypeScript',
      excerpt: 'في هذا الدليل الشامل، سنستكشف أفضل الممارسات والتقنيات المستخدمة في تطوير تطبيقات الويب الحديثة باستخدام React و TypeScript، مع التركيز على الأدوات والمكتبات الضرورية',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop',
      slug: 'modern-web-apps-guide',
      author: 'فريق Hoska Dev',
      date: '15 فبراير 2026',
      readTime: '12 دقيقة',
      category: 'تطوير الويب'
    },
    {
      title: 'كيف تبني سيرة ذاتية احترافية تجذب أفضل الشركات التقنية',
      excerpt: 'تعلم كيفية إنشاء سيرة ذاتية قوية ومؤثرة تبرز مهاراتك وخبراتك بطريقة احترافية، مع نصائح عملية من خباء التوظيف في أكبر الشركات التقنية العالمية',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&h=600&fit=crop',
      slug: 'professional-cv-guide',
      author: 'فريق Hoska Dev',
      date: '10 فبراير 2026',
      readTime: '10 دقائق',
      category: 'تطوير المهني'
    },
    {
      title: 'أفضل ممارسات تطوير تطبيقات الويب التفاعلية في 2026',
      excerpt: 'اكتشف أحدث التقنيات والأدوات والممارسات لبناء تطبيقات ويب سريعة، تفاعلية، وقابلة للتوسع في عام 2026، مع أمثلة عملية وتطبيقات واقعية',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=600&fit=crop',
      slug: 'interactive-web-apps-best-practices',
      author: 'فريق Hoska Dev',
      date: '5 فبراير 2026',
      readTime: '15 دقيقة',
      category: 'تطوير الويب'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <img src={logoImage} alt="Logo" className="w-10 h-10 rounded-xl" />
              <div>
                <h2 className="text-lg font-bold text-white">SAHARA BETON ET MULTI SERVICES</h2>
                <p className="text-xs text-white/60">CV Builder</p>
              </div>
            </Link>
            
            <div className="flex items-center gap-4">
              <Link 
                to="/"
                className="text-white/70 hover:text-white transition-colors flex items-center gap-2"
              >
                <ArrowRight className="w-4 h-4" />
                الرئيسية
              </Link>
              <Link 
                to="/app"
                className="px-6 py-2.5 bg-gradient-to-r from-[#9812e0] to-[#7010b0] rounded-xl font-medium hover:shadow-xl hover:shadow-[#9812e0]/50 transition-all"
              >
                دخول التطبيق
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute w-[600px] h-[600px] bg-[#9812e0] rounded-full blur-[150px] opacity-20 -top-48 -right-48 animate-pulse"></div>
          <div className="absolute w-[600px] h-[600px] bg-[#05f224] rounded-full blur-[150px] opacity-20 top-48 -left-48"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#9812e0]/20 to-[#05f224]/20 rounded-full border border-white/20 mb-6">
              <BookOpen className="w-5 h-5 text-[#05f224]" />
              <span className="text-sm font-medium">مدونة التقنية</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              مقالات تقنية
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#9812e0] to-[#05f224]">
                شاملة ومفيدة
              </span>
            </h1>
            <p className="text-xl text-white/70 leading-relaxed max-w-2xl mx-auto">
              اكتشف أحدث الأفكار والنصائح في عالم تطوير الويب والبرمجة من فريق خبراء Hoska Dev
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto space-y-12">
          {posts.map((post, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link 
                to={`/blog/${post.slug}`}
                className="group block bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/20 hover:border-[#9812e0]/50 transition-all hover:scale-[1.02]"
              >
                <div className="grid md:grid-cols-5 gap-0">
                  <div className="md:col-span-2">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover min-h-[250px]"
                    />
                  </div>
                  <div className="md:col-span-3 p-8">
                    <div className="flex items-center gap-4 mb-4 text-sm text-white/60">
                      <span className="px-3 py-1 bg-[#9812e0]/20 rounded-full text-[#9812e0] font-medium">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {post.author}
                      </span>
                    </div>
                    
                    <h2 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-[#05f224] transition-colors">
                      {post.title}
                    </h2>
                    
                    <p className="text-white/70 leading-relaxed mb-6">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-white/50 text-sm">{post.date}</span>
                      <span className="inline-flex items-center gap-2 text-[#9812e0] font-medium group-hover:gap-3 transition-all">
                        قراءة المقال
                        <ChevronRight className="w-5 h-5" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-[#9812e0]/10 to-[#05f224]/10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              جاهز لبناء سيرتك الذاتية؟
            </h2>
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              ابدأ الآن في إنشاء سيرة ذاتية احترافية تساعدك في تحقيق أهدافك المهنية
            </p>
            <Link 
              to="/app"
              className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#9812e0] to-[#7010b0] rounded-xl font-bold text-xl hover:shadow-2xl hover:shadow-[#9812e0]/50 transition-all"
            >
              ابدأ الآن
              <ArrowRight className="w-6 h-6" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-white/60 text-sm">
            جميع الحقوق محفوظة © 2026 SAHARA BETON ET MULTI SERVICES
          </p>
          <p className="text-white/60 text-sm mt-2">
            طوّر بواسطة 
            <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors"> Hoska Dev</a>
          </p>
        </div>
      </footer>
    </div>
  );
}