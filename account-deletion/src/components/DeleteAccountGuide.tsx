import { User, FileText, CheckCircle, AlertTriangle, Phone, Mail, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/558c2f6af5a7366bce78fb9a42517c47142477e4.png";
import step2Image from "figma:asset/f7182e8ef95bfa455815dd9af93d174c435f5a07.png";
import step3Image from "figma:asset/7c3e920e7d4b0c8318345b6f71e5c9ae485f79ca.png";
import logoImage from "figma:asset/4cf6ce1905108936e1156a4d2498161102714185.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على أيقونة الحساب",
      description: "في أسفل التطبيق، اضغط على أيقونة \"حسابي\" البنفسجية (أيقونة المستخدم في أقصى اليسار من شريط التنقل السفلي) للوصول إلى صفحة الملف الشخصي وإعدادات الحساب.",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "ابحث عن منطقة الخطر",
      description: 'في صفحة إدارة الحساب، قم بالتمرير للأسفل عبر الأقسام: "معلومات الحساب"، "الدعم والمساعدة"، "سياسة الخصوصية"، "الشروط والأحكام"، "تسجيل خروج". ستجد قسم "المنطقة الخطرة" في الأسفل، وفيه زر "حذف الحساب" باللون الوردي مع أيقونة سلة المهملات ونص "حذف نهائي للحساب والبيانات".',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة منبثقة بعنوان "تحذير: حذف الحساب" مع أيقونة تحذير حمراء، وتسألك: "هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء". يوجد تنبيه أحمر يقول "هذا الإجراء لا يمكن التراجع عنه". اضغط على زر "حذف الحساب" الوردي لإتمام العملية، أو "إلغاء" للعودة.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #2a1a3a 50%, #1a2a1a 100%)' }}>
      {/* Header */}
      <div className="text-white py-16 px-4" style={{ background: 'linear-gradient(135deg, #6a1b9a 0%, #8e24aa 30%, #66bb6a 70%, #81c784 100%)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <img 
            src={logoImage} 
            alt="SAHARA BETON ET MULTI SERVICES Logo" 
            className="w-52 h-52 mx-auto mb-6 object-contain drop-shadow-2xl"
          />
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl">SAHARA BETON ET MULTI SERVICES</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="p-6 rounded-3xl mb-12 flex gap-4" style={{ background: 'linear-gradient(to right, #ffebee, #fce4ec)', borderRight: '4px solid #e91e63' }}>
          <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#c62828' }} />
          <div>
            <h3 className="text-lg mb-2" style={{ color: '#b71c1c' }}>تحذير هام</h3>
            <p style={{ color: '#c62828' }}>
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك وطلبات خدمات البناء والخرسانة ومعلوماتك الشخصية بشكل دائم من SAHARA BETON ET MULTI SERVICES.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-shadow" style={{ border: '2px solid transparent', backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, #6a1b9a, #8e24aa, #66bb6a)', backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box' }}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #6a1b9a, #66bb6a)' }}>
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10" style={{ color: '#6a1b9a' }} />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="rounded-3xl p-4 shadow-inner" style={{ background: 'linear-gradient(135deg, #f3e5f5, #e8f5e9)' }}>
                        <img 
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 animate-bounce" style={{ color: '#6a1b9a' }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}