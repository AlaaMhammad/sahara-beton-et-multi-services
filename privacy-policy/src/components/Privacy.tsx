import { ChevronRight, Shield, Eye, Lock, UserCheck, Database, AlertCircle } from 'lucide-react';
import logoImage from 'figma:asset/42ea1ad2d95cd1cb8479d0bdffd706161814c0ad.png';

interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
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
                <Shield className="w-8 h-8 text-[#0a0a0a]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-1">سياسة الخصوصية</h1>
                <p className="text-[#05f224] text-sm font-medium">🔒 كيف نحمي بياناتك</p>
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
                <Shield className="w-6 h-6 text-[#0a0a0a]" />
              </div>
              <h2 className="text-xl text-white font-bold">التزامنا بخصوصيتك</h2>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              في SAHARA BETON ET MULTI SERVICES، نحن ملتزمون بحماية خصوصيتك وأمان بياناتك الشخصية. توضح هذه السياسة كيفية جمعنا واستخدامنا وحماية معلوماتك.
            </p>
          </div>

          <div className="space-y-6">
            {/* Section 1 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-xl flex items-center justify-center shadow-lg">
                  <Database className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">المعلومات التي نجمعها</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <p className="mb-2">نقوم بجمع المعلومات التالية:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>المعلومات الشخصية: الاسم، البريد الإلكتروني، رقم الهاتف</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>معلومات السيرة الذاتية: الخبرات، التعليم، المهارات</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>معلومات الاستخدام: كيفية استخدامك للتطبيق</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#05f224] to-[#04d920] rounded-xl flex items-center justify-center shadow-lg">
                  <Eye className="w-5 h-5 text-[#0a0a0a]" />
                </div>
                <h3 className="text-white font-bold">كيف نستخدم معلوماتك</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <p className="mb-2">نستخدم معلوماتك للأغراض التالية:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>إنشاء وإدارة سيرتك الذاتية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>حفظ تقدمك والمعلومات المدخلة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>التواصل معك بخصوص خدماتنا</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تحسين جودة خدماتنا</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-xl flex items-center justify-center shadow-lg">
                  <Lock className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">حماية معلوماتك</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <p className="mb-2">نتخذ تدابير أمنية صارمة لحماية بياناتك:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تشفير البيانات أثناء النقل والتخزين</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تخزين محلي آمن في متصفحك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الوصول المحدود للبيانات للموظفين المصرح لهم فقط</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>مراجعة وتحديث إجراءات الأمان بشكل منتظم</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#05f224] to-[#04d920] rounded-xl flex items-center justify-center shadow-lg">
                  <UserCheck className="w-5 h-5 text-[#0a0a0a]" />
                </div>
                <h3 className="text-white font-bold">حقوقك</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <p className="mb-2">لديك الحق في:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الوصول إلى بياناتك الشخصية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تصحيح أو تحديث معلوماتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>طلب حذف حسابك وبياناتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الاعتراض على معالجة بياناتك</span>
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
                <h3 className="text-white font-bold">مشاركة المعلومات</h3>
              </div>
              <div className="pr-12 text-sm text-white/70 space-y-2">
                <p className="mb-2">نحن لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط في الحالات التالية:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>مع موافقتك الصريحة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لتلبية متطلبات قانونية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-[#05f224] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لحماية حقوقنا وممتلكاتنا</span>
                  </li>
                </ul>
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
              <h3 className="text-[#0a0a0a] font-bold mb-1">اتصل بنا</h3>
              <p className="text-sm text-[#0a0a0a]/80 leading-relaxed">
                إذا كان لديك أي أسئلة حول سياسة الخصوصية، يرجى التواصل معنا:
              </p>
            </div>
          </div>
          <div className="space-y-2 text-sm text-[#0a0a0a]/90">
            <p className="flex items-center gap-2">
              <span className="text-[#9812e0]">📧</span>
              <span className="font-medium">info@saharabetonetmultiservices.shop</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-[#9812e0]">🌐</span>
              <span className="font-medium">https://saharabetonetmultiservices.site</span>
            </p>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center mb-6">
          <p className="text-xs text-white/50">آخر تحديث: 11 فبراير 2026</p>
        </div>
      </div>
    </div>
  );
}