import { ChevronRight, Phone, MessageSquare, Mail, Globe, Clock, HelpCircle, FileText } from 'lucide-react';
import { useState } from 'react';
import logoImage from 'figma:asset/42ea1ad2d95cd1cb8479d0bdffd706161814c0ad.png';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: 'كيف أبدأ في إنشاء سيرتي الذاتية؟',
      answer: 'ابدأ من الصفحة الرئيسية بالضغط على "بناء السيرة الذاتية"، ثم اختر القسم الذي تريد البدء به. ننصح بالبدء بالمعلومات الشخصية ثم الانتقال للأقسام الأخرى تدريجياً.'
    },
    {
      question: 'هل يمكنني حفظ تقدمي والعودة لاحقاً؟',
      answer: 'نعم، يتم حفظ جميع بياناتك تلقائياً في متصفحك. يمكنك العودة في أي وقت لإكمال أو تعديل سيرتك الذاتية.'
    },
    {
      question: 'كيف يمكنني تحميل سيرتي الذاتية؟',
      answer: 'بعد إكمال جميع الأقسام، يمكنك الذهاب إلى صفحة "سيرتي الذاتية" والضغط على زر "تحميل CV" لتحمي سيرتك بصيغة PDF احترافية.'
    },
    {
      question: 'هل الخدمة مجانية؟',
      answer: 'نعم، خدمة إنشاء السيرة الذاتية الأساسية مجانية بالكامل. يمكنك إنشاء وتحميل سيرتك الذاتية دون أي رسوم.'
    },
    {
      question: 'هل بياناتي آمنة؟',
      answer: 'نعم، جميع بياناتك محفوظة محلياً في متصفحك فقط. نحن لا نخزن معلوماتك الشخصية على خوادمنا، مما يضمن أقصى درجات الخصوصية.'
    },
    {
      question: 'هل يمكنني تعديل سيرتي الذاتية بعد إنشائها؟',
      answer: 'نعم بالتأكيد! يمكنك تعديل أي قسم في أي وقت. فقط اذهب إلى "سيرتي الذاتية" واختر القسم الذي تريد تعديله.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24" dir="rtl">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-[#9812e0] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-[#05f224] rounded-full blur-3xl opacity-20 top-64 -left-32"></div>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="bg-gradient-to-r from-[#9812e0] via-[#7010b0] to-[#9812e0] text-white p-6 rounded-b-3xl shadow-2xl">
          <div className="max-w-md mx-auto">
            <button
              onClick={onBack}
              className="mb-6 text-[#05f224] hover:text-white flex items-center gap-2 transition-colors font-medium group"
            >
              <ChevronRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span>رجوع</span>
            </button>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#05f224] to-[#04d920] rounded-2xl flex items-center justify-center shadow-2xl">
                <HelpCircle className="w-8 h-8 text-[#0a0a0a]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-1">المساعدة والدعم</h1>
                <p className="text-[#05f224] text-sm font-medium">💬 نحن هنا للمساعدة</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="max-w-md mx-auto px-4 -mt-4 relative z-10">
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl mb-6">
          <h2 className="text-xl text-white mb-5 flex items-center gap-2 font-bold">
            <MessageSquare className="w-6 h-6 text-[#05f224]" />
            تواصل معنا
          </h2>

          <div className="space-y-3">
            <a
              href="tel:+966500000000"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#05f224] to-[#04d920] rounded-2xl hover:shadow-2xl hover:shadow-[#05f224]/20 transition-all group"
            >
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Phone className="w-7 h-7 text-[#9812e0]" />
              </div>
              <div>
                <p className="text-sm text-[#0a0a0a]/70 font-medium">اتصل بنا</p>
                <p className="text-[#0a0a0a] font-bold text-lg">+966 50 000 0000</p>
              </div>
            </a>

            <a
              href="mailto:info@saharabetonetmultiservices.shop"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#05f224] to-[#04d920] rounded-2xl hover:shadow-2xl hover:shadow-[#05f224]/20 transition-all group"
            >
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Mail className="w-7 h-7 text-[#9812e0]" />
              </div>
              <div>
                <p className="text-sm text-[#0a0a0a]/70 font-medium">البريد الإلكتروني</p>
                <p className="text-[#0a0a0a] font-bold text-sm">info@saharabetonetmultiservices.shop</p>
              </div>
            </a>

            <a
              href="https://saharabetonetmultiservices.site"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#05f224] to-[#04d920] rounded-2xl hover:shadow-2xl hover:shadow-[#05f224]/20 transition-all group"
            >
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Globe className="w-7 h-7 text-[#9812e0]" />
              </div>
              <div>
                <p className="text-sm text-[#0a0a0a]/70 font-medium">الموقع الإلكتروني</p>
                <p className="text-[#0a0a0a] font-bold">https://saharabetonetmultiservices.site</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#05f224] to-[#04d920] rounded-2xl">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg">
                <Clock className="w-7 h-7 text-[#9812e0]" />
              </div>
              <div>
                <p className="text-sm text-[#0a0a0a]/70 font-medium">ساعات العمل</p>
                <p className="text-[#0a0a0a] font-bold text-lg">متاح 24/7</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl mb-6">
          <h2 className="text-xl text-white mb-5 flex items-center gap-2 font-bold">
            <HelpCircle className="w-6 h-6 text-[#05f224]" />
            الأسئلة الشائعة
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="border-2 border-white/10 rounded-2xl overflow-hidden bg-white/5">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 hover:bg-[#05f224]/10 transition-all group"
                >
                  <span className="text-right text-white font-medium pr-2">{faq.question}</span>
                  <ChevronRight 
                    className={`w-5 h-5 text-[#05f224] transform transition-transform flex-shrink-0 ${
                      openFaq === index ? 'rotate-90' : ''
                    } group-hover:scale-110`}
                  />
                </button>
                {openFaq === index && (
                  <div className="p-4 pt-0 text-white/70 text-sm leading-relaxed border-t border-white/10 bg-white/5">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Service Info */}
        <div className="bg-gradient-to-br from-[#05f224] to-[#04d920] rounded-3xl p-6 border-2 border-[#9812e0] shadow-2xl">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 p-3 shadow-lg">
              <img src={logoImage} alt="SAHARA BETON ET MULTI SERVICES" className="w-full h-full object-contain rounded-lg" />
            </div>
            <div>
              <h3 className="text-[#0a0a0a] font-bold mb-2 text-lg">SAHARA BETON ET MULTI SERVICES</h3>
              <p className="text-sm text-[#0a0a0a]/80 leading-relaxed mb-3">
                نحن متخصصون في خدمة إنشاء السير الذاتية الاحترافية بأحدث التصاميم والمعايير. فريقنا جاهز لمساعدتك.
              </p>
              <ul className="space-y-2 text-sm text-[#0a0a0a]/90">
                <li className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#9812e0]" />
                  <span className="font-medium">سير ذاتية احترافية مجانية</span>
                </li>
                <li className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#9812e0]" />
                  <span className="font-medium">تصاميم عصرية وجذابة</span>
                </li>
                <li className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#9812e0]" />
                  <span className="font-medium">خدمة سريعة ومتاحة 24/7</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}