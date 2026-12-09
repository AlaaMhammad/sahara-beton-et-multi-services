import { CheckCircle2, Clock, FileEdit, Briefcase, GraduationCap, Globe, BookOpen, Laptop, ChevronLeft, Download, Share2, Package, Calendar } from 'lucide-react';
import { CVData, CVStepType } from '../App';

interface CVHistoryProps {
  cvData: CVData[];
  onEditStep: (step: CVStepType) => void;
}

const getStepIcon = (type: CVStepType) => {
  switch (type) {
    case 'work-cv':
      return Briefcase;
    case 'scholarship-cv':
      return GraduationCap;
    case 'volunteer-cv':
      return Globe;
    case 'academic-cv':
      return BookOpen;
    case 'internship-cv':
      return Laptop;
    default:
      return Briefcase;
  }
};

const getStepName = (type: CVStepType) => {
  switch (type) {
    case 'work-cv':
      return 'سيرة ذاتية للعمل';
    case 'scholarship-cv':
      return 'سيرة ذاتية للمنح الدراسية';
    case 'volunteer-cv':
      return 'سيرة ذاتية للتطوع في الخارج';
    case 'academic-cv':
      return 'سيرة ذاتية أكاديمية';
    case 'internship-cv':
      return 'سيرة ذاتية للتدريب';
    default:
      return 'سيرة ذاتية';
  }
};

const getStatusInfo = (status: 'draft' | 'in-progress' | 'completed') => {
  switch (status) {
    case 'completed':
      return {
        icon: CheckCircle2,
        text: 'مكتمل',
        color: 'text-[#05f224]',
        bg: 'bg-[#05f224]/20',
        border: 'border-[#05f224]/30'
      };
    case 'in-progress':
      return {
        icon: Clock,
        text: 'قيد التنفيذ',
        color: 'text-[#9812e0]',
        bg: 'bg-[#9812e0]/20',
        border: 'border-[#9812e0]/30'
      };
    case 'draft':
      return {
        icon: FileEdit,
        text: 'مسودة',
        color: 'text-white/40',
        bg: 'bg-white/5',
        border: 'border-white/10'
      };
  }
};

export function CVHistory({ cvData, onEditStep }: CVHistoryProps) {
  const completedCount = cvData.filter(item => item.status === 'completed').length;
  const inProgressCount = cvData.filter(item => item.status === 'in-progress').length;

  // تجميع الطلبات حسب النوع
  const groupedByType = cvData.reduce((acc, item) => {
    if (!acc[item.stepType]) {
      acc[item.stepType] = [];
    }
    acc[item.stepType].push(item);
    return acc;
  }, {} as Record<CVStepType, CVData[]>);

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24" dir="rtl">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#9812e0] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#05f224] rounded-full blur-3xl opacity-20 top-32 -left-32"></div>
        </div>

        <div className="relative z-10 px-6 pt-8 pb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#9812e0] to-[#05f224] rounded-2xl flex items-center justify-center shadow-xl">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl text-white font-bold">طلباتي</h1>
              <p className="text-white/60 text-sm">جميع السير الذاتية المطلوبة</p>
            </div>
          </div>

          {/* Stats Cards */}
          {cvData.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/20 text-center">
                <div className="text-2xl font-bold text-white mb-1">{cvData.length}</div>
                <div className="text-white/60 text-xs">إجمالي</div>
              </div>
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/20 text-center">
                <div className="text-2xl font-bold text-[#05f224] mb-1">{completedCount}</div>
                <div className="text-white/60 text-xs">مكتمل</div>
              </div>
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/20 text-center">
                <div className="text-2xl font-bold text-[#9812e0] mb-1">{inProgressCount}</div>
                <div className="text-white/60 text-xs">قيد العمل</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Orders List */}
      <div className="px-6 space-y-6">
        {cvData.length === 0 ? (
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-2xl p-12 border border-white/10 text-center">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-10 h-10 text-white/40" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">لا توجد طلبات بعد</h3>
            <p className="text-white/60 text-sm mb-6">ابدأ بطلب أحد أنواع السير الذاتية</p>
          </div>
        ) : (
          <>
            {/* عرض الطلبات مرتبة من الأحدث للأقدم */}
            {Object.entries(groupedByType).map(([type, orders]) => {
              const StepIcon = getStepIcon(type as CVStepType);
              const stepName = getStepName(type as CVStepType);
              
              return (
                <div key={type} className="space-y-3">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-lg flex items-center justify-center">
                      <StepIcon className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-white font-bold text-sm">{stepName}</h3>
                    <div className="flex-1 h-px bg-white/10"></div>
                    <span className="text-white/40 text-xs">{orders.length} طلب</span>
                  </div>

                  {orders.map((item) => {
                    const statusInfo = getStatusInfo(item.status);
                    const StatusIcon = statusInfo.icon;

                    return (
                      <button
                        key={item.id}
                        onClick={() => onEditStep(item.stepType)}
                        className="w-full group"
                      >
                        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/20 hover:border-[#9812e0]/50 transition-all hover:shadow-xl hover:shadow-[#9812e0]/20 hover:scale-[1.02] active:scale-[0.98]">
                          <div className="flex items-start gap-4">
                            {/* Icon */}
                            <div className="w-12 h-12 bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                              <StepIcon className="w-6 h-6 text-white" />
                            </div>

                            {/* Content */}
                            <div className="flex-1 text-right">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h3 className="text-white font-bold text-base mb-1 group-hover:text-[#05f224] transition-colors">
                                    طلب #{item.id.slice(-4)}
                                  </h3>
                                  <p className="text-white/60 text-xs flex items-center gap-1">
                                    <Calendar className="w-3 h-3" />
                                    {item.date}
                                  </p>
                                </div>
                                <div className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-[#9812e0] transition-all">
                                  <ChevronLeft className="w-4 h-4 text-white/50 group-hover:text-white" />
                                </div>
                              </div>

                              {/* Status Badge */}
                              <div className="flex items-center gap-2 mb-3">
                                <div className={`px-3 py-1 ${statusInfo.bg} ${statusInfo.border} border rounded-full flex items-center gap-1.5`}>
                                  <StatusIcon className={`w-3.5 h-3.5 ${statusInfo.color}`} />
                                  <span className={`text-xs font-medium ${statusInfo.color}`}>
                                    {statusInfo.text}
                                  </span>
                                </div>
                              </div>

                              {/* Progress Bar */}
                              <div className="flex items-center gap-2">
                                <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-gradient-to-r from-[#9812e0] to-[#05f224] rounded-full transition-all duration-500"
                                    style={{ width: `${item.completionPercentage}%` }}
                                  ></div>
                                </div>
                                <span className="text-[#05f224] text-sm font-bold min-w-[45px] text-left">
                                  {item.completionPercentage}%
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Data Preview */}
                          {item.data && item.data.fullName && (
                            <div className="bg-white/5 rounded-xl p-3 border border-white/10 mt-3">
                              <p className="text-white/80 text-sm">
                                <span className="text-white/50">الاسم:</span> {item.data.fullName}
                              </p>
                              {item.data.email && (
                                <p className="text-white/80 text-sm mt-1">
                                  <span className="text-white/50">البريد:</span> {item.data.email}
                                </p>
                              )}
                              {item.data.position && (
                                <p className="text-white/80 text-sm mt-1">
                                  <span className="text-white/50">المنصب:</span> {item.data.position}
                                </p>
                              )}
                              {item.data.degree && (
                                <p className="text-white/80 text-sm mt-1">
                                  <span className="text-white/50">المؤهل:</span> {item.data.degree}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              );
            })}

            {/* Download Section */}
            {completedCount > 0 && (
              <div className="bg-gradient-to-br from-[#9812e0]/10 to-[#05f224]/10 backdrop-blur-xl rounded-2xl p-6 border border-[#9812e0]/30 mt-6">
                <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#05f224]" />
                  لديك {completedCount} سيرة ذاتية مكتملة!
                </h4>
                <p className="text-white/70 text-sm mb-4 leading-relaxed">
                  يمكنك الآن تحميل أو مشاركة سيرك الذاتية بصيغ مختلفة
                </p>
                <div className="flex gap-3">
                  <button className="flex-1 py-3 bg-gradient-to-r from-[#9812e0] to-[#7010b0] text-white rounded-xl font-medium hover:shadow-xl hover:shadow-[#9812e0]/50 transition-all flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" />
                    تحميل الكل
                  </button>
                  <button className="flex-1 py-3 bg-white/5 border border-white/20 text-white rounded-xl font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                    <Share2 className="w-4 h-4" />
                    مشاركة
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
