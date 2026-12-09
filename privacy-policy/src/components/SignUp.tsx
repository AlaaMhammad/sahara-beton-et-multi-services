import { useState } from 'react';
import { User } from '../App';
import { ChevronRight, User as UserIcon, Mail, Lock, Eye, EyeOff, UserPlus, Shield } from 'lucide-react';
import logoImage from 'figma:asset/42ea1ad2d95cd1cb8479d0bdffd706161814c0ad.png';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('كلمات المرور غير متطابقة');
      return;
    }

    if (password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    if (!agreeToTerms) {
      setError('يجب الموافقة على الشروط والأحكام');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const userData: User = {
        name: name,
        email: email,
        photoURL: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop'
      };
      onSignUp(userData);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 pb-24 relative overflow-hidden" dir="rtl">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-[#9812e0] rounded-full blur-3xl opacity-20 -top-48 -right-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-[#05f224] rounded-full blur-3xl opacity-20 -bottom-48 -left-48 animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-md w-full my-8 relative z-10">
        <button
          onClick={onBack}
          className="mb-8 text-[#05f224] hover:text-white flex items-center gap-2 transition-colors bg-white/5 backdrop-blur-sm rounded-2xl px-5 py-3 border border-white/10 font-medium group"
        >
          <ChevronRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>رجوع</span>
        </button>

        {/* Logo Section */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#9812e0] to-[#05f224] rounded-3xl blur-2xl opacity-50"></div>
              <img 
                src={logoImage} 
                alt="SAHARA BETON ET MULTI SERVICES" 
                className="relative w-24 h-24 rounded-3xl shadow-2xl"
              />
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 mb-3">
            <UserPlus className="w-8 h-8 text-[#05f224]" />
            <h1 className="text-3xl text-white font-bold">إنشاء حساب جديد</h1>
          </div>
          <p className="text-sm text-[#05f224] font-medium">SAHARA BETON ET MULTI SERVICES</p>
        </div>

        {/* Sign Up Form */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-8 border border-white/10 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Input */}
            <div>
              <label className="block text-sm text-white/80 mb-3 font-medium">الاسم الكامل</label>
              <div className="relative group">
                <UserIcon className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5 group-focus-within:text-[#05f224] transition-colors" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pr-12 pl-4 py-4 border-2 border-white/10 rounded-2xl focus:outline-none focus:border-[#9812e0] transition-all bg-white/5 text-white placeholder-white/40"
                  placeholder="أحمد محمد"
                  required
                />
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-sm text-white/80 mb-3 font-medium">البريد الإلكتروني</label>
              <div className="relative group">
                <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5 group-focus-within:text-[#05f224] transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pr-12 pl-4 py-4 border-2 border-white/10 rounded-2xl focus:outline-none focus:border-[#9812e0] transition-all bg-white/5 text-white placeholder-white/40"
                  placeholder="example@saharabetonetmultiservices.shop"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm text-white/80 mb-3 font-medium">كلمة المرور</label>
              <div className="relative group">
                <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5 group-focus-within:text-[#05f224] transition-colors" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-12 pl-12 py-4 border-2 border-white/10 rounded-2xl focus:outline-none focus:border-[#9812e0] transition-all bg-white/5 text-white placeholder-white/40"
                  placeholder="••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-[#05f224] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password Input */}
            <div>
              <label className="block text-sm text-white/80 mb-3 font-medium">تأكيد كلمة المرور</label>
              <div className="relative group">
                <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5 group-focus-within:text-[#05f224] transition-colors" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pr-12 pl-4 py-4 border-2 border-white/10 rounded-2xl focus:outline-none focus:border-[#9812e0] transition-all bg-white/5 text-white placeholder-white/40"
                  placeholder="••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-[#05f224] transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Terms Agreement */}
            <div className="flex items-start gap-3 p-4 bg-[#05f224]/10 border border-[#05f224]/30 rounded-2xl backdrop-blur-sm">
              <input
                type="checkbox"
                id="terms"
                checked={agreeToTerms}
                onChange={(e) => setAgreeToTerms(e.target.checked)}
                className="mt-1 w-5 h-5 rounded-lg border-[#05f224] text-[#9812e0] focus:ring-[#05f224] bg-white/10"
              />
              <label htmlFor="terms" className="text-sm text-white/80 cursor-pointer leading-relaxed">
                أوافق على{' '}
                <button type="button" onClick={onTerms} className="text-[#05f224] hover:underline font-medium">
                  الشروط والأحكام
                </button>
                {' '}و{' '}
                <button type="button" onClick={onPrivacy} className="text-[#05f224] hover:underline font-medium">
                  سياسة الخصوصية
                </button>
              </label>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#9812e0] to-[#7010b0] text-white py-4 rounded-2xl hover:shadow-2xl hover:shadow-[#9812e0]/50 transition-all duration-300 transform hover:scale-[1.02] font-medium text-lg flex items-center justify-center gap-2"
            >
              <UserPlus className="w-5 h-5" />
              <span>إنشاء الحساب</span>
            </button>
          </form>

          {/* Security Note */}
          <div className="mt-6 flex items-start gap-3 p-4 bg-blue-500/10 border border-blue-500/30 rounded-2xl">
            <Shield className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-blue-200 leading-relaxed">
              🔒 بياناتك آمنة ومحمية. نحن نستخدم أعلى معايير الأمان لحماية معلوماتك الشخصية.
            </p>
          </div>
        </div>

        {/* Login Link */}
        <div className="text-center mt-6 bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
          <p className="text-white/70 text-sm">
            لديك حساب بالفعل؟{' '}
            <button
              onClick={onBack}
              className="text-[#05f224] font-medium hover:underline"
            >
              تسجيل الدخول
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}