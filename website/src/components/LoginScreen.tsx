import { Mail, Lock, Eye, EyeOff, AlertCircle, FileText, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import logoImage from 'figma:asset/42ea1ad2d95cd1cb8479d0bdffd706161814c0ad.png';

interface LoginScreenProps {
  onLogin: (email: string, password: string) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      if (email === 'demo@saharabetonetmultiservices.site' && password === '123456') {
        onLogin(email, password);
      } else {
        setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      {/* Back to Website Button */}
      <Link 
        to="/"
        className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2.5 bg-white/5 backdrop-blur-xl border border-white/20 rounded-xl text-white/70 hover:text-white hover:border-[#9812e0]/50 transition-all group"
      >
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        <span className="text-sm font-medium">العودة للموقع</span>
      </Link>

      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-[#9812e0] rounded-full blur-3xl opacity-20 -top-48 -right-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-[#05f224] rounded-full blur-3xl opacity-20 -bottom-48 -left-48 animate-pulse delay-1000"></div>
        <div className="absolute w-64 h-64 bg-[#7010b0] rounded-full blur-3xl opacity-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#9812e0] to-[#05f224] rounded-3xl blur-xl opacity-50"></div>
              <img 
                src={logoImage} 
                alt="SAHARA BETON Logo" 
                className="relative w-24 h-24 rounded-3xl shadow-2xl"
              />
            </div>
          </div>

          <h1 className="text-3xl font-bold mb-2">
            <span className="bg-gradient-to-r from-[#9812e0] to-[#05f224] bg-clip-text text-transparent">
              SAHARA BETON ET MULTI SERVICES
            </span>
          </h1>
          <p className="text-white/80 text-base font-medium">كاتب السيرة الذاتية الاحترافي</p>
        </div>

        {/* Login Card */}
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/20">
          <h2 className="text-2xl text-white font-bold mb-2 text-center">مرحباً بعودتك</h2>
          <p className="text-white/60 text-sm mb-8 text-center">سجل الدخول لمتابعة بناء سيرتك الذاتية</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pr-12 pl-4 py-4 bg-white/5 border border-white/20 rounded-2xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 transition-all"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-12 pl-12 py-4 bg-white/5 border border-white/20 rounded-2xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 transition-all"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                <AlertCircle className="w-5 h-5 text-red-400" />
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            {/* Forgot Password */}
            <div className="text-left">
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-[#05f224] text-sm hover:underline font-medium"
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-gradient-to-r from-[#9812e0] to-[#7010b0] text-white rounded-2xl font-bold hover:shadow-2xl hover:shadow-[#9812e0]/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  جاري تسجيل الدخول...
                </>
              ) : (
                'تسجيل الدخول'
              )}
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-8 text-center">
            <p className="text-white/60 text-sm">
              ليس لديك حساب؟{' '}
              <button
                onClick={onSignUp}
                className="text-[#05f224] font-bold hover:underline"
              >
                أنشئ حساب جديد
              </button>
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center">
            <div className="w-10 h-10 bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-xl flex items-center justify-center mx-auto mb-2">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <p className="text-white/80 text-xs font-medium">سيرة احترافية</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center">
            <div className="w-10 h-10 bg-gradient-to-br from-[#7010b0] to-[#05f224] rounded-xl flex items-center justify-center mx-auto mb-2">
              <span className="text-white text-lg">🚀</span>
            </div>
            <p className="text-white/80 text-xs font-medium">سهل الاستخدام</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center">
            <div className="w-10 h-10 bg-gradient-to-br from-[#05f224] to-[#04d920] rounded-xl flex items-center justify-center mx-auto mb-2">
              <span className="text-white text-lg">⚡</span>
            </div>
            <p className="text-white/80 text-xs font-medium">نتائج فورية</p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-white/40 text-xs">
            © 2026 SAHARA BETON ET MULTI SERVICES
          </p>
          <p className="text-white/30 text-xs mt-1">
            saharabetonetmultiservices.site
          </p>
        </div>
      </div>
    </div>
  );
}