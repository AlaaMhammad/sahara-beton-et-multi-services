import { useState, useEffect } from 'react';
import { Home, FileText, User, FolderOpen } from 'lucide-react';
import { LoginScreen } from './LoginScreen';
import { ForgotPassword } from './ForgotPassword';
import { CVStepSelection } from './CVStepSelection';
import { CVForm } from './CVForm';
import { CVHistory } from './CVHistory';
import { Profile } from './Profile';
import { SignUp } from './SignUp';
import { AccountInfo } from './AccountInfo';
import { Help } from './Help';
import { Privacy } from './Privacy';
import { HomeScreen } from './HomeScreen';
import { Terms } from './Terms';
import { DeleteAccountModal } from './DeleteAccountModal';
import logoImage from 'figma:asset/42ea1ad2d95cd1cb8479d0bdffd706161814c0ad.png';

// تحديث أيقونة التطبيق
if (typeof document !== 'undefined') {
  document.title = 'SAHARA BETON ET MULTI SERVICES - كاتب السيرة الذاتية';
  
  const oldLinks = document.querySelectorAll("link[rel*='icon']");
  oldLinks.forEach(link => link.remove());
  
  const link = document.createElement('link');
  link.rel = 'icon';
  link.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='0.9em' font-size='90'>📋</text></svg>";
  document.head.appendChild(link);
}

export type CVStepType = 'work-cv' | 'scholarship-cv' | 'volunteer-cv' | 'academic-cv' | 'internship-cv';

export interface CVData {
  id: string;
  stepType: CVStepType;
  date: string;
  status: 'draft' | 'in-progress' | 'completed';
  title: string;
  data: any;
  completionPercentage: number;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultCVData: CVData[] = [
  {
    id: '1',
    stepType: 'work-cv',
    date: '2026-02-10',
    status: 'completed',
    title: 'سيرة ذاتية للعمل',
    data: {
      fullName: 'محمد أحمد الصالح',
      phone: '+966501234567',
      email: 'mohamed@example.com',
      address: 'الرياض، المملكة العربية السعودية',
      position: 'مهندس برمجيات',
      experience: '5 سنوات خبرة في تطوير التطبيقات',
      skills: 'React, TypeScript, Node.js'
    },
    completionPercentage: 100
  },
  {
    id: '2',
    stepType: 'scholarship-cv',
    date: '2026-02-08',
    status: 'in-progress',
    title: 'سيرة ذاتية للمنح الدراسية',
    data: {
      fullName: 'فاطمة علي',
      phone: '+966502345678',
      email: 'fatima@example.com',
      address: 'جدة، المملكة العربية السعودية',
      degree: 'بكالوريوس علوم الحاسب',
      university: 'جامعة الملك سعود',
      gpa: '4.5 من 5',
      researchInterests: 'الذكاء الاصطناعي وتعلم الآلة'
    },
    completionPercentage: 75
  }
];

const DEMO_EMAIL = 'demo@saharabetonetmultiservices.site';

export function CVApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'cv-steps' | 'cv-form' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'help' | 'privacy' | 'terms'>('home');
  const [previousScreen, setPreviousScreen] = useState<string>('home');
  const [selectedStep, setSelectedStep] = useState<CVStepType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [cvData, setCVData] = useState<CVData[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('cvUser');
    const savedCVData = localStorage.getItem('cvData');
    
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        if (typeof parsedUser === 'string') {
          const newUser: User = {
            name: parsedUser.split('@')[0],
            email: parsedUser,
            photoURL: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop'
          };
          setUser(newUser);
          localStorage.setItem('cvUser', JSON.stringify(newUser));
        } else if (typeof parsedUser === 'object' && parsedUser !== null) {
          if (!parsedUser.photoURL) {
            parsedUser.photoURL = 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop';
            localStorage.setItem('cvUser', JSON.stringify(parsedUser));
          }
          setUser(parsedUser);
        }
        setIsLoggedIn(true);
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('cvUser');
      }
    }
    
    if (savedCVData) {
      try {
        setCVData(JSON.parse(savedCVData));
      } catch (error) {
        console.error('Error parsing CV data:', error);
        setCVData(defaultCVData);
        localStorage.setItem('cvData', JSON.stringify(defaultCVData));
      }
    } else {
      setCVData(defaultCVData);
      localStorage.setItem('cvData', JSON.stringify(defaultCVData));
    }
  }, []);

  const handleLogin = (email: string, password: string) => {
    const userData: User = {
      name: email === DEMO_EMAIL ? 'سارة الحربي' : email.split('@')[0],
      email: email,
      photoURL: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop'
    };
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('cvUser', JSON.stringify(userData));
    
    if (userData.email === DEMO_EMAIL) {
      setCVData(defaultCVData);
      localStorage.setItem('cvData', JSON.stringify(defaultCVData));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('cvUser', JSON.stringify(userData));
    setCVData([]);
    localStorage.removeItem('cvData');
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    localStorage.setItem('cvUser', JSON.stringify(userData));
  };

  const handleStepSelect = (step: CVStepType) => {
    setSelectedStep(step);
    setCurrentScreen('cv-form');
  };

  const handleCVSubmit = (data: Omit<CVData, 'id'>) => {
    const newData: CVData = {
      ...data,
      id: Date.now().toString()
    };
    const updatedData = [newData, ...cvData];
    setCVData(updatedData);
    localStorage.setItem('cvData', JSON.stringify(updatedData));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    localStorage.removeItem('cvUser');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    localStorage.removeItem('cvUser');
    localStorage.removeItem('cvData');
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setCVData([]);
    setShowDeleteModal(false);
  };

  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('home')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('home')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onPrivacy={() => {
          setPreviousScreen('home');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('home');
          setCurrentScreen('terms');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]" dir="rtl">
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onBuildCV={() => setCurrentScreen('cv-steps')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            cvData={cvData}
            logo={logoImage}
          />
        )}
        
        {currentScreen === 'cv-steps' && (
          <CVStepSelection onSelectStep={handleStepSelect} />
        )}
        
        {currentScreen === 'cv-form' && selectedStep && (
          <CVForm 
            stepType={selectedStep}
            onSubmit={handleCVSubmit}
            onCancel={() => setCurrentScreen('cv-steps')}
          />
        )}
        
        {currentScreen === 'history' && (
          <CVHistory cvData={cvData} onEditStep={handleStepSelect} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0f0f0f]/95 backdrop-blur-2xl border-t-2 border-[#9812e0]/30 max-w-md mx-auto shadow-2xl z-50">
        <div className="flex justify-around py-2 px-4">
          <button
            onClick={() => setCurrentScreen('home')}
            className="relative group flex-1 py-2"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'home' ? 'transform -translate-y-1' : ''
            }`}>
              {currentScreen === 'home' && (
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-[#9812e0] to-[#05f224] rounded-full"></div>
              )}
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'bg-gradient-to-br from-[#9812e0] to-[#7010b0] shadow-xl shadow-[#9812e0]/50 scale-110'
                  : 'bg-white/5 group-hover:bg-white/10'
              }`}>
                <Home className={`w-5 h-5 transition-all ${
                  currentScreen === 'home' ? 'text-white' : 'text-white/50 group-hover:text-white/80'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'text-[#05f224] font-bold'
                  : 'text-white/50 group-hover:text-white/70'
              }`}>
                الرئيسية
              </span>
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('cv-steps')}
            className="relative group flex-1 py-2"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'cv-steps' || currentScreen === 'cv-form' ? 'transform -translate-y-1' : ''
            }`}>
              {(currentScreen === 'cv-steps' || currentScreen === 'cv-form') && (
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-[#9812e0] to-[#05f224] rounded-full"></div>
              )}
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'cv-steps' || currentScreen === 'cv-form'
                  ? 'bg-gradient-to-br from-[#9812e0] to-[#7010b0] shadow-xl shadow-[#9812e0]/50 scale-110'
                  : 'bg-white/5 group-hover:bg-white/10'
              }`}>
                <FileText className={`w-5 h-5 transition-all ${
                  currentScreen === 'cv-steps' || currentScreen === 'cv-form' ? 'text-white' : 'text-white/50 group-hover:text-white/80'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'cv-steps' || currentScreen === 'cv-form'
                  ? 'text-[#05f224] font-bold'
                  : 'text-white/50 group-hover:text-white/70'
              }`}>
                بناء CV
              </span>
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('history')}
            className="relative group flex-1 py-2"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'history' ? 'transform -translate-y-1' : ''
            }`}>
              {currentScreen === 'history' && (
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-[#9812e0] to-[#05f224] rounded-full"></div>
              )}
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'bg-gradient-to-br from-[#9812e0] to-[#7010b0] shadow-xl shadow-[#9812e0]/50 scale-110'
                  : 'bg-white/5 group-hover:bg-white/10'
              }`}>
                <FolderOpen className={`w-5 h-5 transition-all ${
                  currentScreen === 'history' ? 'text-white' : 'text-white/50 group-hover:text-white/80'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'text-[#05f224] font-bold'
                  : 'text-white/50 group-hover:text-white/70'
              }`}>
                طلباتي
              </span>
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('profile')}
            className="relative group flex-1 py-2"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                ? 'transform -translate-y-1' : ''
            }`}>
              {(currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms') && (
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-[#9812e0] to-[#05f224] rounded-full"></div>
              )}
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                  ? 'bg-gradient-to-br from-[#9812e0] to-[#7010b0] shadow-xl shadow-[#9812e0]/50 scale-110'
                  : 'bg-white/5 group-hover:bg-white/10'
              }`}>
                <User className={`w-5 h-5 transition-all ${
                  currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms' ? 'text-white' : 'text-white/50 group-hover:text-white/80'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                  ? 'text-[#05f224] font-bold'
                  : 'text-white/50 group-hover:text-white/70'
              }`}>
                حسابي
              </span>
            </div>
          </button>
        </div>
      </div>

      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}
