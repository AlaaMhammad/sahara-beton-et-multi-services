import { Link, useParams } from 'react-router';
import { ArrowRight, Clock, User, ExternalLink, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';
import logoImage from 'figma:asset/42ea1ad2d95cd1cb8479d0bdffd706161814c0ad.png';

interface BlogPostData {
  title: string;
  excerpt: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  content: React.ReactNode;
}

const blogPosts: Record<string, BlogPostData> = {
  'modern-web-apps-guide': {
    title: 'دليل شامل لبناء تطبيقات الويب الحديثة باستخدام React وTypeScript',
    excerpt: 'تعرف على أفضل الممارسات والأدوات المستخدمة في تطوير تطبيقات الويب الحديثة',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop',
    author: 'فريق Hoska Dev',
    date: '15 فبراير 2026',
    readTime: '12 دقيقة',
    category: 'تطوير الويب',
    content: (
      <>
        <p className="text-lg leading-relaxed text-white/80 mb-6">
          في عالم التطوير الحديث، أصبحت تطبيقات الويب أكثر تعقيداً وتطوراً من أي وقت مضى. في هذا الدليل الشامل، سنستكشف كيفية بناء تطبيقات ويب حديثة وقوية باستخدام React وTypeScript، وهما من أكثر التقنيات استخداماً في صناعة تطوير الويب اليوم.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">لماذا React و TypeScript؟</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          React هي مكتبة JavaScript شهيرة طورتها Facebook، وهي تُستخدم لبناء واجهات مستخدم تفاعلية وديناميكية. من ناحية أخرى، TypeScript هي لغة برمجة مطورة بواسطة Microsoft، وهي عبارة عن JavaScript مع إضافة نظام الأنواع (Type System) الذي يساعد في كتابة كود أكثر أماناً وقابلية للصيانة.
        </p>
        <p className="leading-relaxed text-white/80 mb-6">
          في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>، نعتمد على React و TypeScript في جميع مشاريعنا لأنهما يوفران توازناً مثالياً بين السرعة في التطوير والجودة في الكود. هذه التقنيات تساعدنا في تقديم حلول برمجية موثوقة وقالة للتوسع لعملائنا.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">الأدوات الأساسية للبدء</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          قبل البدء في تطوير تطبيقك، تحتاج إلى إعداد بيئة التطوير الخاصة بك. إليك قائمة بالأدوات الضرورية:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-6 mr-6">
          <li><strong className="text-white">Node.js و npm:</strong> منصة JavaScript وأداة إدارة الحزم الأساسية</li>
          <li><strong className="text-white">Visual Studio Code:</strong> محرر نصوص قوي ومجاني مع دعم ممتاز لـ TypeScript</li>
          <li><strong className="text-white">Vite:</strong> أداة بناء سريعة وحديثة للتطبيقات</li>
          <li><strong className="text-white">ESLint و Prettier:</strong> أدوات لضمان جودة ونظافة الكود</li>
        </ul>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">بنية المشروع المثالية</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          بنية المشروع الجيدة هي أساس أي تطبيق ناجح. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>، نتبع بنية منظمة تسهل الصيانة والتوسع المستقبلي:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-6 mr-6">
          <li><strong className="text-white">/src/components:</strong> المكونات القابلة لإعادة الاستخدام</li>
          <li><strong className="text-white">/src/pages:</strong> صفحات التطبيق الرئيسية</li>
          <li><strong className="text-white">/src/hooks:</strong> React Hooks المخصصة</li>
          <li><strong className="text-white">/src/utils:</strong> الدوال المساعدة والأدوات المشتركة</li>
          <li><strong className="text-white">/src/types:</strong> تعريفات الأنواع في TypeScript</li>
          <li><strong className="text-white">/src/api:</strong> طبقة الاتصال بالـ API</li>
        </ul>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">إدارة الحالة (State Management)</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          إدارة الحالة هي أحد أهم جوانب تطوير تطبيقات React. هناك عدة خيارات مشهورة:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li><strong className="text-white">Context API:</strong> حل مدمج في React، مناسب للتطبيقات الصغيرة والمتوسطة</li>
          <li><strong className="text-white">Redux Toolkit:</strong> مكتبة قوية لإدارة الحالة المعقدة</li>
          <li><strong className="text-white">Zustand:</strong> مكتبة خفيفة وبسيطة لإدارة الحالة</li>
          <li><strong className="text-white">React Query:</strong> مثالية لإدارة حالة البيانات من الخادم</li>
        </ul>
        <p className="leading-relaxed text-white/80 mb-6">
          في مشاريع <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>، نختار أداة إدارة الحالة بناءً على متطلبات المشروع وحجمه. للتطبيقات الكبيرة، نفضل Redux Toolkit مع TypeScript للحصول على تجربة تطوير آمنة ومنظمة.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">التصميم والـ Styling</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          لتصميم واجهات مستخدم جميلة وعصرية، هناك عدة خيارات رائعة:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li><strong className="text-white">Tailwind CSS:</strong> إطار عمل utility-first يوفر مرونة كبيرة وسرعة في التطوير</li>
          <li><strong className="text-white">styled-components:</strong> CSS-in-JS لكتابة أنماط ديناميكية مرتبطة بالمكونات</li>
          <li><strong className="text-white">Material-UI:</strong> مكتبة مكونات جاهزة بتصميم Material Design</li>
          <li><strong className="text-white">Chakra UI:</strong> مكتبة مكونات حديثة مع دعم ممتاز لـ Accessibility</li>
        </ul>
        <p className="leading-relaxed text-white/80 mb-6">
          في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>، نفضل استخدام Tailwind CSS لأنه يمنحنا مرونة كاملة في التصميم مع الحفاظ على حجم ملفات CSS صغيراً. كما نستخدم مكتبات UI جاهزة عند الحاجة لتسريع عملية التطوير.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">التوجيه (Routing)</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          لإدارة التنقل بين الصفحات في تطبيق React، نحتاج إلى مكتبة توجيه. React Router هي الخيار الأكثر شعبية واستخداماً. النسخة الأحدث (React Router v7) تقدم مميزات قوية مثل:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-6 mr-6">
          <li>Data Loading المدمج</li>
          <li>Nested Routes للتنظيم الأفضل</li>
          <li>دعم Server-Side Rendering</li>
          <li>Error Boundaries المدمجة</li>
        </ul>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">الاتصال بالـ API</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          معظم تطبيقات الويب الحديثة تحتاج إلى التواصل مع خادم أو API خلفي. هناك عدة طرق للقيام بذلك:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li><strong className="text-white">Fetch API:</strong> الطريقة الأساسية المدمجة في المتصفحات</li>
          <li><strong className="text-white">Axios:</strong> مكتبة شهيرة توفر مميزات إضافية</li>
          <li><strong className="text-white">React Query:</strong> أفضل خيار لإدارة البيانات ��ن الخادم مع التخزين المؤقت</li>
          <li><strong className="text-white">SWR:</strong> مكتبة خفيفة من Vercel لجلب البيانات</li>
        </ul>
        <p className="leading-relaxed text-white/80 mb-6">
          فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a> يوصي بشدة باستخدام React Query أو SWR لأنهما يوفران إدارة تلقائية للتخزين المؤقت، إعادة المحاولة عند الفشل، وتحديث البيانات في الخلفية.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">الاختبار (Testing)</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          الاختبار هو جزء أساسي من تطوير تطبيقات موثوقة. إليك أدوات الاختبار الأساسية:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li><strong className="text-white">Vitest:</strong> إطار اختبار سريع وحديث</li>
          <li><strong className="text-white">React Testing Library:</strong> مكتبة لاختبار مكونات React</li>
          <li><strong className="text-white">Playwright:</strong> أداة قوية للاختبار الشامل (End-to-End)</li>
          <li><strong className="text-white">Jest:</strong> إطار اختبار شامل من Facebook</li>
        </ul>
        <p className="leading-relaxed text-white/80 mb-6">
          في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>، نؤمن بأهمية الاختبار ونستخدم Vitest مع React Testing Library لاختبار المكونات، و Playwright لاختبار التطبيق بالكامل.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">الأداء والتحسين</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          لضمان أن تطبيقك يعمل بسلاسة وسرعة، إليك بعض التقنيات المهمة:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li><strong className="text-white">Code Splitting:</strong> تقسيم الكود إلى أجزاء صغيرة تُحمل عند الحاجة</li>
          <li><strong className="text-white">Lazy Loading:</strong> تحميل المكونات بشكل كسول</li>
          <li><strong className="text-white">Memoization:</strong> استخدام useMemo و useCallback</li>
          <li><strong className="text-white">Image Optimization:</strong> تحسين الصور وتحميلها بكفاءة</li>
        </ul>
        <p className="leading-relaxed text-white/80 mb-6">
          خبراء <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a> يولون اهتماماً خاصاً للأداء، حيث نستخدم أدوات مثل Lighthouse و Chrome DevTools لقياس وتحسين أداء التطبيقات باستمرار.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">النشر والاستضافة</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          بعد الانتهاء من التطوير، تحتاج إلى نشر تطبيقك. هناك العديد من منصات الاستضافة الممتازة:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li><strong className="text-white">Vercel:</strong> مثالية لتطبيقات React و Next.js</li>
          <li><strong className="text-white">Netlify:</strong> منصة شاملة مع CI/CD مدمج</li>
          <li><strong className="text-white">AWS Amplify:</strong> حل من Amazon مع مميزات متقدمة</li>
          <li><strong className="text-white">GitHub Pages:</strong> خيار مجاني للمشاريع الصغيرة</li>
        </ul>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">الخلاصة</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          بناء تطبيقات ويب حديثة باستخدام React و TypeScript يتطلب فهماً جيداً للأدوات والمكتبات المتاحة. من خلال اتباع أفضل الممارسات واستخدام الأدوات المناسبة، يمكنك إنشاء تطبيقات قوية وقابلة للصيانة.
        </p>
        <p className="leading-relaxed text-white/80 mb-6">
          في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline font-bold">Hoska Dev</a>، نحن متخصصون في تطوير تطبيقات الويب الحديثة باستخدام أحدث التقنيات. إذا كنت تحتاج إلى مساعدة في مشروعك القادم، لا تتردد في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">التواصل معنا</a>. تابعنا على <a href="https://twitter.com/hoskadev" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Twitter</a> و <a href="https://linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">LinkedIn</a> لمتابعة آخر أعمالنا ونصائحنا التقنية.
        </p>
      </>
    )
  },
  'professional-cv-guide': {
    title: 'كيف تبني سيرة ذاتية احترافية تجذب أفضل الشركات التقنية',
    excerpt: 'نصائح وإرشادات عملية لإنشاء سيرة ذاتية متميزة تساعدك في الحصول على وظيفتك المثالية',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&h=600&fit=crop',
    author: 'فريق Hoska Dev',
    date: '10 فبراير 2026',
    readTime: '10 دقائق',
    category: 'التطوير المهني',
    content: (
      <>
        <p className="text-lg leading-relaxed text-white/80 mb-6">
          في عالم التكنولوجيا المتسارع، أصبحت السيرة الذاتية الاحترافية أكثر أهمية من أي وقت مضى. السيرة الذاتية هي بطاقة تعريفك الأولى أمام صاحب العمل، وهي التي تحدد ما إذا كنت ستحصل على مقابلة عمل أم لا. في هذا الدليل الش��مل، سنستعرض كيفية إنشاء سيرة ذاتية قوية تجذب انتباه أفضل الشركات التقنية.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">أهمية السيرة الذاتية الاحترافية</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          السيرة الذاتية ليست مجرد قائمة بخبراتك ومهاراتك، بل هي أداة تسويقية تعكس شخصيتك المهنية وقيمتك المضافة. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>، نفهم أهمية السيرة الذاتية القوية، حيث نقوم بتوظيف أفضل المواهب التقنية بناءً على سيرهم الذاتية المتميزة.
        </p>
        <p className="leading-relaxed text-white/80 mb-6">
          الشركات التقنية الكبرى تتلقى مئات أو حتى آلاف السير الذاتية لكل وظيفة. لذلك، يجب أن تكون سيرتك الذاتية مميزة بما يكفي لتبرز بين المتقدمين الآخرين. دراسة حديثة أظهرت أن مسؤولي التوظيف يقضون في المتوسط 6-7 ثوانٍ فقط في مراجعة كل سيرة ذاتية قبل اتخاذ قرار بشأنها.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">البنية الأساسية للسيرة الذاتية</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          السيرة الذاتية الفعالة تتكون من عدة أقسام رئيسية يجب ترتيبها بشكل منطقي:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li><strong className="text-white">المعلومات الشخصية:</strong> الاسم، البريد الإلكتروني، رقم الهاتف، والموقع الإلكتروني (إن وجد)</li>
          <li><strong className="text-white">الملخص المهني:</strong> فقرة قصيرة (2-3 جمل) تلخص خبرتك وأهدافك</li>
          <li><strong className="text-white">الخبرات العملية:</strong> قائمة بالوظائف السابقة مع الإنجازات الرئيسية</li>
          <li><strong className="text-white">المهارات التقنية:</strong> قائمة بالتقنيات واللغات البرمجية التي تتقنها</li>
          <li><strong className="text-white">التعليم:</strong> المؤهلات الأكاديمية والدورات التدريبية</li>
          <li><strong className="text-white">المشاريع:</strong> مشاريعك الشخصية أو مساهماتك في المصادر المفتوحة</li>
        </ul>
        <p className="leading-relaxed text-white/80 mb-6">
          عند <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>، نبحث دائماً عن مرشحين لديهم سير ذاتية منظمة تعكس خبراتهم بوضوح. السيرة الذاتية المنظمة جيداً تسهل علينا تقييم المرشح بسرعة وفعالية.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">كتابة الملخص المهني الفعال</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          الملخص المهني هو أول ما يقرأه صاحب العمل، لذا يجب أن يكون قوياً ومؤثراً. إليك بعض النصائح لكتابة ملخص مهني فعال:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li>ابدأ بسنوات خبرتك ومجال تخصصك</li>
          <li>اذكر مهاراتك الأساسية والتقنيات التي تتقنها</li>
          <li>أضف إنجازاً كمياً يبرز قيمتك (مثل: "زيادة أداء التطبيق بنسبة 40%")</li>
          <li>اختم بهدفك المهني أو ما تبحث عنه</li>
        </ul>
        <p className="leading-relaxed text-white/80 mb-6">
          مثال على ملخص مهني قوي: "مطور Full Stack مع 5 سنوات خبرة في بناء تطبيقات ويب قابلة للتوسع باستخدام React و Node.js. نجحت في قيادة فريق تطوير لإطلاق تطبيق خدمة 100,000 مستخدم نشط. أبحث عن فرصة للمساهمة في مشاريع مبتكرة في شركة تقنية رائدة."
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">عرض الخبرات العملية بطريقة فعالة</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          عند ذكر خبراتك العملية، لا تكتفِ بسرد المسؤوليات، بل ركز على الإنجازات والنتائج. استخدم الأفعال القوية والأرقام لتوضيح تأثيرك:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li>✅ "طورت API REST أدى إلى تحسين سرعة التطبيق بنسبة 35%"</li>
          <li>✅ "قدت فريقاً من 5 مطورين لإطلاق منصة تجارة إلكترونية بميزانية $200,000"</li>
          <li>✅ "نفذت نظام اختبار آلي قلل الأخطاء في الإنتاج بنسبة 60%"</li>
          <li>❌ "مسؤول عن تطوير التطبيقات"</li>
          <li>❌ "العمل مع الفريق"</li>
        </ul>
        <p className="leading-relaxed text-white/80 mb-6">
          في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>، نفضل المرشحين الذين يمكنهم إثبات تأثيرهم من خلال أمثلة ملموسة وأرقام قابلة للقياس. هذا يدل على قدرتهم على تقديم قيمة حقيقية للشركة.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">المهارات التقنية والتقنيات</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          قسم المهارات مهم جداً للمطورين. قم بتصنيف مهاراتك بوضوح:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li><strong className="text-white">لغات البرمجة:</strong> JavaScript, TypeScript, Python, Java</li>
          <li><strong className="text-white">الأطر والمكتبات:</strong> React, Next.js, Node.js, Express</li>
          <li><strong className="text-white">قواعد البيانات:</strong> PostgreSQL, MongoDB, Redis</li>
          <li><strong className="text-white">الأدوات:</strong> Git, Docker, Kubernetes, AWS</li>
          <li><strong className="text-white">المنهجيات:</strong> Agile, Scrum, TDD</li>
        </ul>
        <p className="leading-relaxed text-white/80 mb-6">
          نصيحة من فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>: رتب المهارات حسب مستوى إتقانك لها، وضع أهمها أولاً. لا تذكر مهارات لا تتقنها جيداً، فقد يتم اختبارك فيها أثناء المقابلة.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">المشاريع الشخصية ومساهمات المصادر المفتوحة</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          المشاريع الشخصية تُظهر شغفك بالبرمجة والتعلم المستمر. إليك ما يجب تضمينه:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li>اسم المشروع ووصف مختصر</li>
          <li>التقنيات المستخدمة</li>
          <li>رابط GitHub أو رابط مباشر للمشروع</li>
          <li>الإنجازات أو المميزات البارزة</li>
        </ul>
        <p className="leading-relaxed text-white/80 mb-6">
          المساهمة في المصادر المفتوحة تضيف قيمة كبيرة لسيرتك الذاتية. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>، نقدر المطورين الذين يساهمون في المجتمع التقني ويشاركون معرفتهم مع الآخرين.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">التصميم والتنسيق</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          التصميم الجيد يجعل سيرتك الذاتية سهلة القراءة ومحترفة المظهر:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li>استخدم خطوطاً واضحة وسهلة القراءة (مثل Arial أو Calibri)</li>
          <li>احرص على وجود مساحات بيضاء كافية</li>
          <li>استخدم الألوان بحذر (الأسود والرمادي كافيان عادةً)</li>
          <li>اجعل السيرة الذاتية في صفحة أو صفحتين كحد أقصى</li>
          <li>احفظ الملف بصيغة PDF للحفاظ على التنسيق</li>
        </ul>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">تحسين السيرة الذاتية لأنظمة ATS</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          معظم الشركات الكبرى تستخدم أنظمة تتبع المتقدمين (ATS) لفرز السير الذاتية. إليك كيفية تحسين سيرتك الذاتية لهذه الأنظمة:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li>استخدم الكلمات المفتاحية من الوصف الوظيفي</li>
          <li>تجنب الجداول والأعمدة المعقدة</li>
          <li>استخدم عناوين قياسية (مثل "الخبرات العملية" بدلاً من "رحلتي المهنية")</li>
          <li>احفظ الملف بصيغة .docx أو .pdf</li>
          <li>تجنب الصور والرسومات المعقدة</li>
        </ul>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">الأخطاء الشائعة التي يجب تجنبها</h2>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li><strong className="text-white">الأخطاء الإملائ��ة والنحوية:</strong> راجع سيرتك عدة مرات</li>
          <li><strong className="text-white">المبالغة في الكذب:</strong> كن صادقاً في كل ما تذكره</li>
          <li><strong className="text-white">المعلومات غير ذات الصلة:</strong> ركز على ما هو مهم للوظيفة المستهدفة</li>
          <li><strong className="text-white">استخدام قالب عام:</strong> خصص سيرتك لكل وظيفة تتقدم لها</li>
          <li><strong className="text-white">عدم تحديث السيرة:</strong> حدّث سيرتك بانتظام</li>
        </ul>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">نصائح إضافية من خبراء Hoska Dev</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          بناءً على خبرتنا في توظيف المواهب التقنية في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>، إليك بعض النصائح الإضافية:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-6 mr-6">
          <li>أضف رابط لموقعك الشخصي أو Portfolio</li>
          <li>اربط حساباتك على GitHub و LinkedIn</li>
          <li>اكتب رسالة تغطية مخصصة لكل شركة</li>
          <li>استخدم أدوات مثل تطبيقنا لإنشاء سيرة ذاتية احترافية</li>
          <li>اطلب من أصدقائك أو mentors مراجعة سيرتك</li>
        </ul>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">الخلاصة</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          السيرة الذاتية الاحترافية هي مفتاح دخولك إلى عالم الشركات التقنية الكبرى. من خلال اتباع هذه الإرشادات والنصائح، يمكنك إنشاء سيرة ذاتية قوية تبرز مهاراتك وخبراتك بشكل فعال.
        </p>
        <p className="leading-relaxed text-white/80 mb-6">
          في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline font-bold">Hoska Dev</a>، نحن نبحث دائماً عن مواهب تقنية متميزة. إذا كنت تعتقد أن لديك ما يلزم للانضمام إلى فريقنا، <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">تواصل معنا</a> وأرسل سيرتك الذاتية. تابعنا على <a href="https://twitter.com/hoskadev" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Twitter</a> و <a href="https://linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">LinkedIn</a> لمتابعة نصائحنا حول التطوير المهني وأحدث الوظائف المتاحة.
        </p>
      </>
    )
  },
  'interactive-web-apps-best-practices': {
    title: 'أفضل ممارسات تطوير تطبيقات الويب التفاعلية في 2026',
    excerpt: 'استكشف أحدث التقنيات والأدوات لبناء تطبيقات ويب سريعة وتفاعلية',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=600&fit=crop',
    author: 'فريق Hoska Dev',
    date: '5 فبراير 2026',
    readTime: '15 دقيقة',
    category: 'تطوير الويب',
    content: (
      <>
        <p className="text-lg leading-relaxed text-white/80 mb-6">
          مع التطور السريع في تقنيات الويب، أصبح بناء تطبيقات تفاعلية وسريعة الاستجابة أمراً ضرورياً لنجاح أي مشروع رقمي. في هذا الدليل الشامل، سنستعرض أفضل الممارسات والتقنيات الحديثة لتطوير تطبيقات ويب تفاعلية في عام 2026، بناءً على خبرتنا في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">ما هو التطبيق التفاعلي؟</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          التطبيق التفاعلي هو تطبيق ويب يستجيب بسرعة لتفاعلات المستخدم، ويوفر تجربة سلسة وطبيعية تشبه تطبيقات سطح المكتب أو الهاتف المحمول الأصلية. تشمل خصائص التطبيقات التفاعلية:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-6 mr-6">
          <li>استجابة فورية لتفاعلات المستخدم</li>
          <li>تحديثات في الوقت الفعلي</li>
          <li>رسوم متحركة وانتقالات سلسة</li>
          <li>إمكانية العمل بدون اتصال (Offline-first)</li>
          <li>تجربة مستخدم متسقة عبر جميع الأجهزة</li>
        </ul>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">اختيار الأدوات والإطارات المناسبة</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>، نختار أدواتنا بعناية بناءً على متطلبات المشروع. إليك الأدوات الأكثر فعالية في 2026:
        </p>
        
        <h3 className="text-2xl font-bold mb-3 text-white mt-6">الإطارات الأمامية</h3>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li><strong className="text-white">React:</strong> مكتبة مرنة ومجتمع ضخم، مثالية للتطبيقات المعقدة</li>
          <li><strong className="text-white">Next.js:</strong> إطار React مع Server-Side Rendering وRoute Optimization</li>
          <li><strong className="text-white">Vue 3:</strong> سهل التعلم ومرن، خيار ممتاز للمشاريع المتوسطة</li>
          <li><strong className="text-white">Svelte:</strong> أداء ممتاز وحجم صغير للملفات</li>
        </ul>

        <h3 className="text-2xl font-bold mb-3 text-white mt-6">أدوات البناء</h3>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-6 mr-6">
          <li><strong className="text-white">Vite:</strong> أسرع أداة بناء حالياً مع Hot Module Replacement ممتاز</li>
          <li><strong className="text-white">Turbopack:</strong> أداة بناء جديدة من Vercel بأداء استثنائي</li>
          <li><strong className="text-white">esbuild:</strong> bundler سريع جداً مكتوب بلغة Go</li>
        </ul>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">تحسين الأداء (Performance Optimization)</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          الأداء هو أحد أهم عوامل نجاح التطبيقات التفاعلية. إليك أفضل الممارسات التي نطبقها في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>:
        </p>

        <h3 className="text-2xl font-bold mb-3 text-white mt-6">1. Code Splitting والتحميل الكسول</h3>
        <p className="leading-relaxed text-white/80 mb-4">
          تقسيم الكود يساعد في تحميل الأجزاء الضرورية فقط من التطبيق:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li>استخدم React.lazy() للمكونات التي لا تحتاجها فوراً</li>
          <li>قسم الكود حسب المسارات (Route-based splitting)</li>
          <li>حمّل المكتبات الثقيلة فقط عند الحاجة</li>
        </ul>

        <h3 className="text-2xl font-bold mb-3 text-white mt-6">2. تحسين الصور</h3>
        <p className="leading-relaxed text-white/80 mb-4">
          الصور عادةً تشكل الجزء الأكبر من حجم الصفحة:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li>استخدم صيغ حديثة مثل WebP و AVIF</li>
          <li>طبّق Lazy Loading للصور خارج شاشة العرض</li>
          <li>استخدم مكتبة مثل Sharp أو ImageOptim للضغط التلقائي</li>
          <li>وفّر أحجاماً متعددة للصور (Responsive Images)</li>
        </ul>

        <h3 className="text-2xl font-bold mb-3 text-white mt-6">3. التخزين المؤقت (Caching)</h3>
        <p className="leading-relaxed text-white/80 mb-6">
          استراتيجية التخزين المؤقت الصحيحة تقلل بشكل كبير من أوقات التحميل. في مشاريعنا في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>، نستخدم Service Workers مع استراتيجيات Cache-First أو Network-First حسب نوع البيانات.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">تجربة المستخدم (UX) في التطبيقات التفاعلية</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          التفاعلية ليست فقط عن السرعة، بل عن توفير تجربة مستخدم سلسة وممتعة:
        </p>

        <h3 className="text-2xl font-bold mb-3 text-white mt-6">الرسوم المتحركة والانتقالات</h3>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li>استخدم مكتبات مثل Motion (Framer Motion سابقاً) للرسوم المتحركة السلسة</li>
          <li>التزم بمبادئ الحركة الطبيعية (Easing functions)</li>
          <li>لا تبالغ في الرسوم المتحركة - القليل أفضل من الكثير</li>
          <li>احترم إعدادات المستخدم (prefers-reduced-motion)</li>
        </ul>

        <h3 className="text-2xl font-bold mb-3 text-white mt-6">حالات التحميل والأخطاء</h3>
        <p className="leading-relaxed text-white/80 mb-4">
          التعامل الجيد مع حالات التحم��ل والأخطاء يحسن تجربة المستخدم بشكل كبير:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-6 mr-6">
          <li>استخدم Skeleton Screens بدلاً من Spinners البسيطة</li>
          <li>وفّر رسائل خطأ واضحة وقابلة للتنفيذ</li>
          <li>أضف إمكانية إعادة المحاولة (Retry) للطلبات الفاشلة</li>
          <li>استخدم Optimistic UI Updates لتحسين الشعور بالسرعة</li>
        </ul>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">إدارة الحالة المتقدمة</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          في التطبيقات التفاعلية الكبيرة، إدارة الحالة الفعالة أمر بالغ الأهمية. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>، نستخدم مجموعة من الأدوات:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li><strong className="text-white">React Query / TanStack Query:</strong> لإدارة البيانات من الخادم</li>
          <li><strong className="text-white">Zustand:</strong> لإدارة الحالة المحلية البسيطة</li>
          <li><strong className="text-white">Redux Toolkit:</strong> للتطبيقات الكبيرة والمعقدة</li>
          <li><strong className="text-white">Jotai / Recoil:</strong> لإدارة الحالة الذرية (Atomic State Management)</li>
        </ul>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">التطبيقات في الوقت الفعلي (Real-time Apps)</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          التطبيقات التي تعرض بيانات في الوقت الفعلي أصبحت ضرورية في كثير من المجالات. إليك التقنيات الأساسية:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li><strong className="text-white">WebSockets:</strong> للاتصال ثنائي الاتجاه المستمر</li>
          <li><strong className="text-white">Server-Sent Events (SSE):</strong> للتحديثات أحادية الاتجاه من الخادم</li>
          <li><strong className="text-white">WebRTC:</strong> للاتصالات المباشرة بين المتصفحات (Peer-to-Peer)</li>
        </ul>
        <p className="leading-relaxed text-white/80 mb-6">
          في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>، نستخدم مكتبات مثل Socket.io أو Pusher لتبسيط تطبيق الاتصالات في الوقت الفعلي.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">Progressive Web Apps (PWA)</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          تطبيقات الويب التقدمية تجمع بين أفضل ما في تطبيقات الويب والتطبيقات الأصلية:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li>إمكانية العمل بدون اتصال بالإنترنت</li>
          <li>قابلية التثبيت على الشاشة الرئيسية</li>
          <li>الإشعارات (Push Notifications)</li>
          <li>تجربة تشبه التطبيقات الأصلية</li>
        </ul>
        <p className="leading-relaxed text-white/80 mb-6">
          لتحويل تطبيقك إلى PWA، تحتاج إلى Web App Manifest و Service Worker و HTTPS. أدوات مثل Workbox تسهل هذه العملية كثيراً.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">إمكانية الوصول (Accessibility)</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          التطبيقات التفاعلية يجب أن تكون متاحة للجميع، بما في ذلك الأشخاص ذوي الاحتياجات الخاصة. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>، نولي اهتماماً كبيراً لـ Accessibility:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li>استخدم HTML الدلالي (Semantic HTML)</li>
          <li>وفّر نصوصاً بديلة للصور (Alt text)</li>
          <li>تأكد من إمكانية التنقل بالكيبورد</li>
          <li>استخدم ARIA attributes عند الضرورة</li>
          <li>حافظ على تباين ألوان جيد</li>
          <li>اختبر تطبيقك مع قارئات الشاشة</li>
        </ul>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">الأمان (Security)</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          التطبيقات التفاعلية غالباً تتعامل مع بيانات حساسة. إليك بعض ممارسات الأمان الأساسية:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li><strong className="text-white">HTTPS:</strong> دائماً استخدم HTTPS، ليس HTTP</li>
          <li><strong className="text-white">Content Security Policy (CSP):</strong> يحمي من هجمات XSS</li>
          <li><strong className="text-white">التحقق من المدخلات:</strong> على الخادم وليس فقط على العميل</li>
          <li><strong className="text-white">JWT Tokens:</strong> استخدم tokens آمنة للمصادقة</li>
          <li><strong className="text-white">Rate Limiting:</strong> احمِ API من الطلبات الزائدة</li>
        </ul>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">الاختبار والمراقبة</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          الاختبار الشامل والمراقبة المستمرة ضروريان لضمان جودة التطبيق:
        </p>
        <h3 className="text-2xl font-bold mb-3 text-white mt-6">أنواع الاختبارات</h3>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li><strong className="text-white">Unit Tests:</strong> اختبار الوحدات الفردية (Vitest, Jest)</li>
          <li><strong className="text-white">Integration Tests:</strong> اختبار التفاعل بين المكونات</li>
          <li><strong className="text-white">E2E Tests:</strong> اختبار التطبيق بالكامل (Playwright, Cypress)</li>
          <li><strong className="text-white">Performance Tests:</strong> قياس الأداء (Lighthouse, WebPageTest)</li>
        </ul>

        <h3 className="text-2xl font-bold mb-3 text-white mt-6">أدوات المراقبة</h3>
        <p className="leading-relaxed text-white/80 mb-6">
          في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Hoska Dev</a>، نستخدم أدوات مثل Sentry للأخطاء، Google Analytics للتحليلات، و Vercel Analytics لمراقبة الأداء في الإنتاج.
        </p>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">الذكاء الاصطناعي في التطبيقات التفاعلية</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          في 2026، الذكاء الاصطناعي أصبح جزءاً لا يتجزأ من التطبيقات التفاعلية الحديثة:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-6 mr-6">
          <li><strong className="text-white">Chatbots ومساعدي الذكاء الاصطناعي:</strong> باستخدام OpenAI API أو Claude</li>
          <li><strong className="text-white">التوصيات الذكية:</strong> محركات توصيات مخصصة للمستخدمين</li>
          <li><strong className="text-white">معالجة اللغة الطبيعية:</strong> لفهم استفسارات المستخدمين</li>
          <li><strong className="text-white">الترجمة الفورية:</strong> دعم متعدد اللغات مدعوم بالـ AI</li>
        </ul>

        <h2 className="text-3xl font-bold mb-4 text-white mt-8">الخلاصة والتوصيات</h2>
        <p className="leading-relaxed text-white/80 mb-4">
          بناء تطبيقات ويب تفاعلية وعالية الجودة يتطلب مزيجاً من المهارات التقنية، فهم تجربة المستخدم، والاهتمام بالتفاصيل. إليك ملخص لأهم النقاط:
        </p>
        <ul className="list-disc list-inside space-y-3 text-white/80 mb-4 mr-6">
          <li>اختر الأدوات المناسبة بناءً على متطلبات مشروعك</li>
          <li>أعطِ الأداء أولوية قصوى منذ البداية</li>
          <li>ركز على تجربة المستخدم والتفاعلية</li>
          <li>لا تهمل إمكانية الوصول والأمان</li>
          <li>اختبر بشكل شامل وراقب في الإنتاج</li>
          <li>استمر في التعلم ومواكبة التطورات</li>
        </ul>
        <p className="leading-relaxed text-white/80 mb-6">
          في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline font-bold">Hoska Dev</a>، نطبق هذه الممارسات في جميع مشاريعنا لضمان تقديم تطبيقات ويب عالية الجودة لعملائنا. إذا كنت تبحث عن فريق محترف لبناء تطبيقك التفاعلي، <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">تواصل معنا</a> اليوم. تابعنا على <a href="https://twitter.com/hoskadev" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">Twitter</a> و <a href="https://linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors underline">LinkedIn</a> للحصول على المزيد من النصائح والإرشادات التقنية.
        </p>
      </>
    )
  }
};

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? blogPosts[slug] : null;

  if (!post) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">المقال غير موجود</h1>
          <Link to="/blog" className="text-[#9812e0] hover:text-[#05f224] transition-colors">
                العودة إلى المدونة
          </Link>
        </div>
      </div>
    );
  }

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
                to="/blog"
                className="text-white/70 hover:text-white transition-colors flex items-center gap-2"
              >
                <ArrowRight className="w-4 h-4" />
                المدونة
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

      {/* Hero Image */}
      <div className="relative pt-20 overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title}
          className="w-full h-[400px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-white/60">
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
            <span>{post.date}</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Share Buttons */}
          <div className="flex items-center gap-3 mb-8 pb-8 border-b border-white/10">
            <span className="text-white/60 text-sm">شارك المقال:</span>
            <button className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-[#9812e0] transition-all">
              <Facebook className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-[#9812e0] transition-all">
              <Twitter className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-[#9812e0] transition-all">
              <Linkedin className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-[#9812e0] transition-all">
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {/* Article Content */}
          <div className="prose prose-invert prose-lg max-w-none">
            {post.content}
          </div>

          {/* Hoska Dev Promo */}
          <div className="mt-12 bg-gradient-to-br from-[#9812e0]/10 to-[#05f224]/10 backdrop-blur-xl rounded-2xl p-8 border border-[#9812e0]/30">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-2xl">H</span>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-3">
                  هل تحتاج إلى مساعدة في مشروعك؟
                </h3>
                <p className="text-white/80 mb-4 leading-relaxed">
                  <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#9812e0] hover:text-[#05f224] transition-colors font-bold">Hoska Dev</a> هي شركة متخصصة في تطوير تطبيقات الويب الحديثة والمبتكرة. نحن نساعد الشركات والمؤسسات في تحويل أفكارهم إلى منتجات رقمية ناجحة.
                </p>
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#9812e0] to-[#7010b0] rounded-xl font-medium hover:shadow-xl hover:shadow-[#9812e0]/50 transition-all"
                >
                  تواصل معنا
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Back to Blog */}
          <div className="mt-12 text-center">
            <Link 
              to="/blog"
              className="inline-flex items-center gap-2 text-[#9812e0] hover:text-[#05f224] transition-colors font-medium"
            >
              <ArrowRight className="w-5 h-5" />
              العودة إلى المدونة
            </Link>
          </div>
        </motion.div>
      </article>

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