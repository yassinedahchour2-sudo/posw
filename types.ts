export type View = 'dashboard' | 'inspections' | 'institutionsList' | 'mapView' | 'professors' | 'adminStaff' | 'existingInspectors' | 'services' | 'timetables' | 'educationalMemo' | 'workProgram' | 'labManagement';

export enum InspectionStatus {
  Pending = 'قيد الإنتظار',
  InProgress = 'قيد التنفيذ',
  Completed = 'مكتمل',
  Failed = 'فشل',
}

export type VisitType = 'زيارة تفتيش' | 'مواكبة' | 'تقصي' | 'درس تجريبي';

export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export type InspectorSpecialty = 
    'علوم الحياة و الأرض' | 
    'علوم فيزيائية' | 
    'الرياضيات' | 
    'الفرنسية' | 
    'العربية' | 
    'الأنجليزية' | 
    'الأسبانية' | 
    'الألمانية' | 
    'المعلوميات' | 
    'التربية الإسلامية' | 
    'التربية البدنية' | 
    'التربية الموسيقية' | 
    'التربية الأسرية' | 
    'التوجيه و التخطيط' | 
    'المصالح المادية و المالية';

export const INSPECTOR_SPECIALTIES: InspectorSpecialty[] = [
    'علوم الحياة و الأرض', 
    'علوم فيزيائية', 
    'الرياضيات', 
    'الفرنسية', 
    'العربية', 
    'الأنجليزية', 
    'الأسبانية', 
    'الألمانية', 
    'المعلوميات', 
    'التربية الإسلامية', 
    'التربية البدنية', 
    'التربية الموسيقية', 
    'التربية الأسرية', 
    'التوجيه و التخطيط', 
    'المصالح المادية و المالية'
];

export interface Inspector {
  id:string;
  name: string;
  avatar: string;
  specialty: InspectorSpecialty;
  professionalPhone?: string;
  whatsappPhone?: string;
  notes?: string;
}

export interface Inspection {
  id: string;
  visitType: VisitType;
  professorId: string;
  inspectorId: string;
  institutionName: string;
  commune: string;
  scheduledDateTime: string;
  status: InspectionStatus;
  checklist: ChecklistItem[];
  notes?: string;
}

export interface Institution {
  id: string;
  name: string;
  code: string;
  type: 'ثانوية إعدادية' | 'ثانوية تأهيلية' | 'ملحقة' | 'مختلطة';
  environment: 'حضري' | 'شبه حضري' | 'قروي';
  district: 'أزيلال' | 'دمنات' | 'واويزغت' | 'أبزو';
  commune: string;
  distance: number;
  duration: number; // in minutes
}

export type TimetableActivity = string;
export type TimetableSession = 'm1' | 'm2' | 'm3' | 'm4' | 'e1' | 'e2' | 'e3' | 'e4';
export type TimetableDay = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday';
export type TimetableData = Partial<Record<TimetableDay, Partial<Record<TimetableSession, TimetableActivity>>>>;

export interface Professor {
  id: string;
  // Core Info
  fullNameAr: string;
  fullNameFr: string;
  gender: 'ذكر' | 'أنثى';
  rentalNumber: string; // رقم التأجير
  phoneNumber?: string;
  
  // Professional Background
  professionalCertificate: 'التخرج من المركز الجهوي لمهن التربية و التكوين (CRMEF)' | 'التخرج من المركز التربوي الجهوي (CPR)' | 'التخرج من المدرسة العليا للأساتذة (ENS)' | 'التخرج من مركز التبريز (مبرز)' | 'مركز التبريز (مستبرز)' | 'توظيف مباشر';
  universityDegree: 'دبلوم الدراسات الجامعية العامة' | 'الاجازة' | 'الماستر' | 'الدكتوراه' | 'شهادة أخرى';
  employmentDate: string; // YYYY-MM-DD
  
  // Assignment Info
  framework: 'أستاذ التعليم الثانوي التأهيلي' | 'أستاذ التعليم الثانوي الإعدادي' | 'أستاذ مبرز للتربية و التكوين';
  teachingLevel: 'الثانوي الإعدادي (رسمي)' | 'الثانوي التأهيلي (رسمي)' | 'الثانوي الإعدادي (تكليف)' | 'الثانوي التأهيلي (تكليف)';
  institutionNature: 'وسط حضري' | 'وسط شبه حضري' | 'وسط قروي';
  commune: string;
  institution: string; // مؤسسة الاشتغال
  
  // Career Progression
  grade: 'الثانية - السلم 10' | 'الأولى- السلم 11' | 'الممتازة- خارج الاطار';
  isGradePromotionEligible: 'غير معني' | 'معني بالامتحان المهني' | 'معني بالاختيار';
  rank: number; // 1 to 13
  isRankPromotionEligible: 'نعم' | 'لا';
  isTenureEligible: 'نعم' | 'لا';
  
  // Inspection Info
  lastInspectionScore: string;
  lastInspectionYear: string;

  // Timetable
  timetable?: TimetableData;
  assignedClasses?: string[];
  timetableType?: 'جدول رسمي' | 'تكليف' | 'استكمال';
  
  // Status
  status: 'نشط' | 'في إجازة';
  
  // For backwards compatibility in table view
  name: string;
  cin: string;
}

export interface AdminStaff {
  id: string;
  name: string; // الاسم الكامل
  institution: string; // المؤسسة
  commune: string; // الجماعة
  position: 'مدير' | 'ناظر' | 'حارس عام'; // الصفة
  professionalPhone?: string; // رقم الهاتف المهني
  whatsappPhone?: string; // رقم الواتساب
  notes?: string; // ملاحظات
}

export interface ServiceStaff {
  id: string;
  name: string; // الإسم الكامل
  position: string; // الصفة
  professionalPhone?: string;
  whatsappPhone?: string;
  notes?: string;
}