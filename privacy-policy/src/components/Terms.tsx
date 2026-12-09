import { ChevronRight, FileText, CheckCircle, XCircle, AlertCircle, Scale, Clock } from 'lucide-react';
import logoImage from 'figma:asset/42ea1ad2d95cd1cb8479d0bdffd706161814c0ad.png';

interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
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
                <FileText className="w-8 h-8 text-[#0a0a0a]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-1">الشروط والأحكام</h1>
                <p className="text-[#05f224] text-sm font-medium">📋 شروط استخدام الخدمة</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 -mt-4 relative z-10">
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl mb-6">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#05f224] to-[#04d920] rounded-xl flex items-center justify-center shadow-lg">
                <FileText className="w-6 h-6 text-[#0a0a0a]" />
              </div>
              <h2 className="text-xl text-white font-bold">مرحباً بك في SAHARA BETON ET MULTI SERVICES</h2>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              باستخدامك لخدماتنا، فإنك توافق على الالتزام بالشروط والأحكام التالية. يرجى قراءتها بعناية.
            </p>
          </div>

          <div className="space-y-6">
            {/* Section 1 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-xl flex items-center justify-center shadow-lg">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">الخدمات المقدمة</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <p className="mb-2">نقدم خدمة إنشاء السيرة الذاتية الاحترافية تشمل:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>إدخال المعلومات الشخصية والتواصل</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>إضافة الخبرات لع��لية الوظائف السابقة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تسجيل المؤهلات العلمية والشهادات</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توثيق المهارات التقنية واللغوية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>عرض المشاريع والإنجازات المهنية</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#05f224] to-[#04d920] rounded-xl flex items-center justify-center shadow-lg">
                  <Clock className="w-5 h-5 text-[#0a0a0a]" />
                </div>
                <h3 className="text-white font-bold">استخدام الخدمة</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الخدمة متاحة 24/7 على مدار الأسبوع</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>يمكنك حفظ وتعديل سيرتك الذاتية في أي وقت</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>البيانات تُحفظ محلياً في متصفحك بشكل آمن</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>يمكنك تحميل ومشاركة سيرتك الذاتية بسهولة</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-xl flex items-center justify-center shadow-lg">
                  <Scale className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">حساب المستخدم</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>يجب التسجيل بمعلومات صحيحة ودقيقة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>أنت مسؤول عن الحفاظ على سرية كلمة المرور</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لا يُسمح بمشاركة الحساب مع أشخاص آخرين</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>يمكنك حذف حسابك في أي وقت من الإعدادات</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#05f224] to-[#04d920] rounded-xl flex items-center justify-center shadow-lg">
                  <CheckCircle className="w-5 h-5 text-[#0a0a0a]" />
                </div>
                <h3 className="text-white font-bold">المحتوى والملكية</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>جميع المعلومات المدخلة ملك لك بالكامل</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>أنت مسؤول عن دقة المعلومات المقدمة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لا نتحمل مسؤولية أي معلومات خاطئة أو مضللة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>التصاميم والقوالب ملك لـ SAHARA BETON</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 5 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-xl flex items-center justify-center shadow-lg">
                  <AlertCircle className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">السلوك امقبول</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>استخدام الخدمة للأغراض القانونية فقط</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>عدم محاولة اختراق أو تعطيل الخدمة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>عدم استخدام معلومات مزورة أو مضللة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>احترام حقوق الملكية الفكرية</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 6 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#EF4444] to-[#DC2626] rounded-xl flex items-center justify-center shadow-lg">
                  <XCircle className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">إخلاء المسؤولية</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الخدمة تُقدم "كما هي" دون ضمانات</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لا نضمن قبولك في وظيفة باستخدام السيرة الذاتية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>غير مسؤولين عن فقدان البياات بسبب مسح المتصفح</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 7 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#05f224] to-[#04d920] rounded-xl flex items-center justify-center shadow-lg">
                  <FileText className="w-5 h-5 text-[#0a0a0a]" />
                </div>
                <h3 className="text-white font-bold">تعديل الشروط</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <p>
                  نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إشعارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال التطبيق.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-br from-[#05f224] to-[#04d920] rounded-3xl p-6 border-2 border-[#9812e0] shadow-2xl mb-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-2 flex-shrink-0 shadow-lg">
              <img src={logoImage} alt="SAHARA BETON" className="w-full h-full object-contain rounded-lg" />
            </div>
            <div>
              <h3 className="text-[#0a0a0a] font-bold mb-1">أسئلة حول الشروط؟</h3>
              <p className="text-sm text-[#0a0a0a]/80 leading-relaxed">
                إذا كان لديك أي استفسارات حول شروط الاستخدام، لا تتردد في التواصل معنا:
              </p>
            </div>
          </div>
          <div className="space-y-2 text-sm text-[#0a0a0a]/90">
            <p className="flex items-center gap-2">
              <span className="text-[#9812e0]">📧</span>
              <span className="font-medium">info@saharabetonetmultiservices.shop</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-[#9812e0]">📱</span>
              <span className="font-medium">+966 50 000 0000</span>
            </p>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center mb-6">
          <p className="text-xs text-white/50">آخر تحديث: 11 فبراير 2026</p>
          <p className="text-xs text-white/40 mt-1">بقبولك لهذه الشوط، فإنك توافق على الالتزام بها</p>
        </div>
      </div>
    </div>
  );
}