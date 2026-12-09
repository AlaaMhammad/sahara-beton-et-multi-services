import { ArrowRight, Save, Briefcase, GraduationCap, Globe, BookOpen, Laptop } from 'lucide-react';
import { useState } from 'react';
import { CVStepType, CVData } from '../App';

interface CVFormProps {
  stepType: CVStepType;
  onSubmit: (data: Omit<CVData, 'id'>) => void;
  onCancel: () => void;
}

const stepInfo = {
  'work-cv': {
    title: 'سيرة ذاتية للعمل',
    icon: Briefcase,
    color: '#9812e0'
  },
  'scholarship-cv': {
    title: 'سيرة ذاتية للمنح الدراسية',
    icon: GraduationCap,
    color: '#7010b0'
  },
  'volunteer-cv': {
    title: 'سيرة ذاتية للتطوع في الخارج',
    icon: Globe,
    color: '#9812e0'
  },
  'academic-cv': {
    title: 'سيرة ذاتية أكاديمية',
    icon: BookOpen,
    color: '#05f224'
  },
  'internship-cv': {
    title: 'سيرة ذاتية للتدريب',
    icon: Laptop,
    color: '#7010b0'
  }
};

export function CVForm({ stepType, onSubmit, onCancel }: CVFormProps) {
  const info = stepInfo[stepType];
  const Icon = info.icon;

  // Common Fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  
  // Work CV Fields
  const [position, setPosition] = useState('');
  const [experience, setExperience] = useState('');
  const [skills, setSkills] = useState('');
  
  // Scholarship CV Fields
  const [degree, setDegree] = useState('');
  const [university, setUniversity] = useState('');
  const [gpa, setGpa] = useState('');
  const [researchInterests, setResearchInterests] = useState('');
  
  // Volunteer CV Fields
  const [volunteerExperience, setVolunteerExperience] = useState('');
  const [languages, setLanguages] = useState('');
  const [interests, setInterests] = useState('');
  
  // Academic CV Fields
  const [publications, setPublications] = useState('');
  const [teaching, setTeaching] = useState('');
  const [conferences, setConferences] = useState('');
  
  // Internship CV Fields
  const [currentEducation, setCurrentEducation] = useState('');
  const [projects, setProjects] = useState('');
  const [courses, setCourses] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let formData: any = {
      fullName,
      phone,
      email,
      address
    };

    // Add type-specific fields
    if (stepType === 'work-cv') {
      formData = { ...formData, position, experience, skills };
    } else if (stepType === 'scholarship-cv') {
      formData = { ...formData, degree, university, gpa, researchInterests };
    } else if (stepType === 'volunteer-cv') {
      formData = { ...formData, volunteerExperience, languages, interests };
    } else if (stepType === 'academic-cv') {
      formData = { ...formData, degree, university, publications, teaching, conferences };
    } else if (stepType === 'internship-cv') {
      formData = { ...formData, currentEducation, projects, courses };
    }

    // Calculate completion percentage
    const totalFields = Object.keys(formData).length;
    const filledFields = Object.values(formData).filter(val => val && String(val).trim() !== '').length;
    const completionPercentage = Math.round((filledFields / totalFields) * 100);

    onSubmit({
      stepType,
      date: new Date().toISOString().split('T')[0],
      status: completionPercentage === 100 ? 'completed' : completionPercentage > 50 ? 'in-progress' : 'draft',
      title: info.title,
      data: formData,
      completionPercentage
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24" dir="rtl">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#9812e0] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#05f224] rounded-full blur-3xl opacity-20 top-32 -left-32"></div>
        </div>

        <div className="relative z-10 px-6 pt-8 pb-6">
          <button
            onClick={onCancel}
            className="mb-6 flex items-center gap-2 text-white/60 hover:text-white transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>

          <div className="flex items-center gap-4 mb-4">
            <div 
              className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl"
              style={{ backgroundColor: info.color }}
            >
              <Icon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl text-white font-bold">{info.title}</h1>
              <p className="text-white/60 text-sm">املأ البيانات لإنشاء طلب جديد</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="px-6 space-y-6">
        {/* Common Fields */}
        <div className="space-y-4">
          <h3 className="text-white font-bold text-lg mb-4">المعلومات الأساسية</h3>
          
          <div>
            <label className="block text-white/80 text-sm mb-2 font-medium">الاسم الكامل *</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
              placeholder="أحمد محمد السعيد"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">رقم الهاتف *</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                placeholder="+966501234567"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">البريد الإلكتروني *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                placeholder="ahmed@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-white/80 text-sm mb-2 font-medium">العنوان</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
              placeholder="الرياض، المملكة العربية السعودية"
            />
          </div>
        </div>

        {/* Work CV Specific Fields */}
        {stepType === 'work-cv' && (
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg mb-4">معلومات العمل</h3>
            
            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">المسمى الوظيفي المطلوب *</label>
              <input
                type="text"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                placeholder="مهندس برمجيات"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">الخبرات العملية *</label>
              <textarea
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                required
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 resize-none"
                placeholder="اذكر خبراتك العملية السابقة..."
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">المهارات *</label>
              <textarea
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                required
                rows={3}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 resize-none"
                placeholder="اذكر مهاراتك المهنية..."
              />
            </div>
          </div>
        )}

        {/* Scholarship CV Specific Fields */}
        {stepType === 'scholarship-cv' && (
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg mb-4">المعلومات الأكاديمية</h3>
            
            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">المؤهل العلمي *</label>
              <input
                type="text"
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                placeholder="بكالوريوس علوم الحاسب"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">الجامعة *</label>
              <input
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                placeholder="جامعة الملك سعود"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">المعدل التراكمي (GPA) *</label>
              <input
                type="text"
                value={gpa}
                onChange={(e) => setGpa(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                placeholder="4.5 من 5.0"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">اهتماماتك البحثية *</label>
              <textarea
                value={researchInterests}
                onChange={(e) => setResearchInterests(e.target.value)}
                required
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 resize-none"
                placeholder="اذكر اهتماماتك البحثية والأكاديمية..."
              />
            </div>
          </div>
        )}

        {/* Volunteer CV Specific Fields */}
        {stepType === 'volunteer-cv' && (
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg mb-4">معلومات التطوع</h3>
            
            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">الخبرات التطوعية *</label>
              <textarea
                value={volunteerExperience}
                onChange={(e) => setVolunteerExperience(e.target.value)}
                required
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 resize-none"
                placeholder="اذكر خبراتك في العمل التطوعي..."
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">اللغات *</label>
              <input
                type="text"
                value={languages}
                onChange={(e) => setLanguages(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                placeholder="العربية (لغة أم)، الإنجليزية (متقدم)، الفرنسية (متوسط)"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">اهتماماتك *</label>
              <textarea
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                required
                rows={3}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 resize-none"
                placeholder="اذكر اهتماماتك وهواياتك..."
              />
            </div>
          </div>
        )}

        {/* Academic CV Specific Fields */}
        {stepType === 'academic-cv' && (
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg mb-4">السيرة الأكاديمية</h3>
            
            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">أعلى مؤهل علمي *</label>
              <input
                type="text"
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                placeholder="دكتوراه في علوم الحاسب"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">الجامعة *</label>
              <input
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                placeholder="جامعة الملك عبدالله للعلوم والتقنية"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">المنشورات والأبحاث *</label>
              <textarea
                value={publications}
                onChange={(e) => setPublications(e.target.value)}
                required
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 resize-none"
                placeholder="اذكر منشوراتك العلمية وأبحاثك..."
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">الخبرة التدريسية *</label>
              <textarea
                value={teaching}
                onChange={(e) => setTeaching(e.target.value)}
                required
                rows={3}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 resize-none"
                placeholder="اذكر خبرتك في التدريس..."
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">المؤتمرات وورش العمل</label>
              <textarea
                value={conferences}
                onChange={(e) => setConferences(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 resize-none"
                placeholder="اذكر المؤتمرات وورش العمل التي شاركت بها..."
              />
            </div>
          </div>
        )}

        {/* Internship CV Specific Fields */}
        {stepType === 'internship-cv' && (
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg mb-4">معلومات التدريب</h3>
            
            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">التعليم الحالي *</label>
              <input
                type="text"
                value={currentEducation}
                onChange={(e) => setCurrentEducation(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                placeholder="طالب سنة رابعة - هندسة برمجيات"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">المشاريع الطلابية *</label>
              <textarea
                value={projects}
                onChange={(e) => setProjects(e.target.value)}
                required
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 resize-none"
                placeholder="اذكر المشاريع التي قمت بها..."
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">الدورات التدريبية *</label>
              <textarea
                value={courses}
                onChange={(e) => setCourses(e.target.value)}
                required
                rows={3}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 resize-none"
                placeholder="اذكر الدورات التدريبية التي حصلت عليها..."
              />
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="flex gap-3 sticky bottom-20 pt-4 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a] to-transparent pb-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-4 bg-white/5 border border-white/20 text-white rounded-2xl font-bold hover:bg-white/10 transition-all"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="flex-1 py-4 bg-gradient-to-r from-[#9812e0] to-[#7010b0] text-white rounded-2xl font-bold hover:shadow-xl hover:shadow-[#9812e0]/50 transition-all flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            إرسال الطلب
          </button>
        </div>
      </form>
    </div>
  );
}
