
import React, { useState, useMemo, useEffect } from 'react';
import { Inspection, InspectionStatus, Inspector, Institution, View, Professor, AdminStaff, ServiceStaff } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import InspectionsList from './components/InspectionsList';
import Header from './components/Header';
import InstitutionsListPage from './components/InstitutionsList';
import ConfirmationModal from './components/ConfirmationModal';
import ProfessorsListPage from './components/ProfessorsListPage';
import AdminStaffListPage from './components/DirectorsListPage';
import InspectorsListPage from './components/InspectorsListPage';
import ServicesListPage from './components/ServicesListPage';
import MapView from './components/MapView';
import TimetablesPage from './components/TimetablesPage';
import EducationalMemoPage from './components/EducationalMemoPage';
import WorkProgramPage from './components/WorkProgramPage';
import LabManagementPage from './components/LabManagementPage';


// Mock Data
const MOCK_INSPECTORS: Inspector[] = [
  { id: '1', name: 'أحمد محمود', avatar: 'https://picsum.photos/seed/inspector1/40/40', specialty: 'الرياضيات', professionalPhone: '0537000001', whatsappPhone: '0661000001', notes: 'متخصص في الأولمبياد.' },
  { id: '2', name: 'فاطمة علي', avatar: 'https://picsum.photos/seed/inspector2/40/40', specialty: 'علوم الحياة و الأرض', professionalPhone: '0537000002', whatsappPhone: '0661000002', notes: 'مفتشة منسقة.' },
  { id: '3', name: 'خالد سعيد', avatar: 'https://picsum.photos/seed/inspector3/40/40', specialty: 'العربية', professionalPhone: '0537000003', whatsappPhone: '0661000003', notes: '' },
  { id: '4', name: 'مريم العلوي', avatar: 'https://picsum.photos/seed/inspector4/40/40', specialty: 'التوجيه و التخطيط', professionalPhone: '0537000004', whatsappPhone: '0661000004', notes: 'مسؤولة عن قطاع أزيلال.' },
  { id: '5', name: 'يوسف إدريسي', avatar: 'https://picsum.photos/seed/inspector5/40/40', specialty: 'الفرنسية', professionalPhone: '0537000005', whatsappPhone: '0661000005', notes: 'متخصص في DELF/DALF.' },
];

const MOCK_PROFESSORS: Professor[] = [
    { 
        id: 'PROF-001', 
        fullNameAr: 'يوسف العلمي',
        fullNameFr: 'Youssef Alami',
        gender: 'ذكر',
        rentalNumber: 'AB12345',
        professionalCertificate: 'التخرج من المركز الجهوي لمهن التربية و التكوين (CRMEF)',
        universityDegree: 'الماستر',
        employmentDate: '2015-09-01',
        framework: 'أستاذ التعليم الثانوي التأهيلي',
        teachingLevel: 'الثانوي التأهيلي (رسمي)',
        institutionNature: 'وسط حضري',
        commune: 'أزيلال البلدية',
        institution: 'ثانوية الأطلس التأهيلية',
        grade: 'الأولى- السلم 11',
        isGradePromotionEligible: 'معني بالاختيار',
        rank: 7,
        isRankPromotionEligible: 'نعم',
        isTenureEligible: 'لا',
        lastInspectionScore: '18.5',
        lastInspectionYear: '2022',
        phoneNumber: '0611223344',
        status: 'نشط',
        name: 'يوسف العلمي',
        cin: 'AB12345',
        timetable: {
            monday: { m1: 'تدريس', m2: 'تدريس', e1: 'دعم' },
            tuesday: { m3: 'تدريس', m4: 'تدريس' },
            wednesday: { m1: 'تدريس', m2: 'تدريس' }
        },
        assignedClasses: ['2 ع ف', '2 ع ح أ']
    },
    { 
        id: 'PROF-002', 
        fullNameAr: 'ليلى الشاوي',
        fullNameFr: 'Laila Chaoui',
        gender: 'أنثى',
        rentalNumber: 'CD67890',
        professionalCertificate: 'التخرج من المدرسة العليا للأساتذة (ENS)',
        universityDegree: 'الاجازة',
        employmentDate: '2018-09-10',
        framework: 'أستاذ التعليم الثانوي التأهيلي',
        teachingLevel: 'الثانوي التأهيلي (رسمي)',
        institutionNature: 'وسط شبه حضري',
        commune: 'ابزو',
        institution: 'ثانوية ابن سينا',
        grade: 'الثانية - السلم 10',
        isGradePromotionEligible: 'معني بالامتحان المهني',
        rank: 4,
        isRankPromotionEligible: 'لا',
        isTenureEligible: 'نعم',
        lastInspectionScore: '17',
        lastInspectionYear: '2023',
        phoneNumber: '0655443322',
        status: 'نشط',
        name: 'ليلى الشاوي',
        cin: 'CD67890',
        timetable: {
            friday: { e1: 'تدريس', e2: 'تدريس', e3: 'أنشطة' }
        },
        assignedClasses: ['1 ع ت', 'ج م ع']
    },
    { 
        id: 'PROF-003', 
        fullNameAr: 'هشام نظيف',
        fullNameFr: 'Hicham Nadif',
        gender: 'ذكر',
        rentalNumber: 'EF11223',
        professionalCertificate: 'توظيف مباشر',
        universityDegree: 'الدكتوراه',
        employmentDate: '2010-01-15',
        framework: 'أستاذ التعليم الثانوي الإعدادي',
        teachingLevel: 'الثانوي الإعدادي (تكليف)',
        institutionNature: 'وسط قروي',
        commune: 'أيت تامليل',
        institution: 'إعدادية تافسنا',
        grade: 'الممتازة- خارج الاطار',
        isGradePromotionEligible: 'غير معني',
        rank: 10,
        isRankPromotionEligible: 'نعم',
        isTenureEligible: 'لا',
        lastInspectionScore: '19',
        lastInspectionYear: '2021',
        status: 'في إجازة',
        name: 'هشام نظيف',
        cin: 'EF11223'
    },
    { 
        id: 'PROF-004', 
        fullNameAr: 'سارة بوخريص',
        fullNameFr: 'Sara Boukhris',
        gender: 'أنثى',
        rentalNumber: 'GH44556',
        professionalCertificate: 'التخرج من المركز التربوي الجهوي (CPR)',
        universityDegree: 'الاجازة',
        employmentDate: '2020-09-05',
        framework: 'أستاذ التعليم الثانوي الإعدادي',
        teachingLevel: 'الثانوي الإعدادي (رسمي)',
        institutionNature: 'وسط حضري',
        commune: 'أفورار',
        institution: 'إعدادية أفورار',
        grade: 'الثانية - السلم 10',
        isGradePromotionEligible: 'غير معني',
        rank: 3,
        isRankPromotionEligible: 'نعم',
        isTenureEligible: 'لا',
        lastInspectionScore: 'بدون',
        lastInspectionYear: '',
        phoneNumber: '0699887766',
        status: 'نشط',
        name: 'سارة بوخريص',
        cin: 'GH44556'
    },
];

const MOCK_INSPECTIONS: Inspection[] = [
    {
        id: 'INS-001',
        visitType: 'زيارة تفتيش',
        professorId: 'PROF-001',
        inspectorId: '1',
        institutionName: 'ثانوية الأطلس التأهيلية',
        commune: 'أزيلال البلدية',
        scheduledDateTime: '2024-09-15T10:00',
        status: InspectionStatus.Completed,
        checklist: [
            { id: 'c1-1', text: 'التحضير للدرس', completed: true },
            { id: 'c1-2', text: 'إدارة الفصل', completed: true },
        ],
        notes: 'أداء ممتاز.',
    },
    {
        id: 'INS-002',
        visitType: 'مواكبة',
        professorId: 'PROF-002',
        inspectorId: '2',
        institutionName: 'ثانوية ابن سينا',
        commune: 'ابزو',
        scheduledDateTime: '2024-09-20T14:30',
        status: InspectionStatus.InProgress,
        checklist: [
            { id: 'c2-1', text: 'مراجعة أساليب التدريس', completed: true },
            { id: 'c2-2', text: 'تخطيط الدرس المقبل', completed: false },
        ],
    },
    {
        id: 'INS-003',
        visitType: 'درس تجريبي',
        professorId: 'PROF-004',
        inspectorId: '3',
        institutionName: 'إعدادية أفورار',
        commune: 'أفورار',
        scheduledDateTime: '2024-09-25T09:00',
        status: InspectionStatus.Pending,
        checklist: [],
    },
    {
        id: 'INS-004',
        visitType: 'تقصي',
        professorId: 'PROF-003',
        inspectorId: '4',
        institutionName: 'إعدادية تافسنا',
        commune: 'أيت تامليل',
        scheduledDateTime: '2024-09-18T11:00',
        status: InspectionStatus.Pending,
        checklist: [],
    },
    {
        id: 'INS-005',
        visitType: 'زيارة تفتيش',
        professorId: 'PROF-001', // This one creates a conflict with professor's timetable
        inspectorId: '1',
        institutionName: 'ثانوية الأطلس التأهيلية',
        commune: 'أزيلال البلدية',
        scheduledDateTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().substring(0,11) + '09:00',
        status: InspectionStatus.Pending,
        checklist: [],
        notes: 'This inspection has a scheduling conflict.',
    }
];

const MOCK_INSTITUTIONS: Institution[] = [
  { id: 'INST-001', name: 'ثانوية الأطلس التأهيلية', code: 'A123', type: 'ثانوية تأهيلية', environment: 'حضري', district: 'أزيلال', commune: 'أزيلال البلدية', distance: 5, duration: 10 },
  { id: 'INST-002', name: 'إعدادية تافسنا', code: 'B456', type: 'ثانوية إعدادية', environment: 'قروي', district: 'دمنات', commune: 'أيت تامليل', distance: 45, duration: 60 },
  { id: 'INST-003', name: 'مجموعة مدارس بين الويدان', code: 'C789', type: 'مختلطة', environment: 'قروي', district: 'واويزغت', commune: 'بين الويدان', distance: 80, duration: 95 },
  { id: 'INST-004', name: 'ثانوية ابن سينا', code: 'D101', type: 'ثانوية تأهيلية', environment: 'شبه حضري', district: 'أبزو', commune: 'ابزو', distance: 25, duration: 30 },
  { id: 'INST-005', name: 'ملحقة زاوية أحنصال', code: 'E112', type: 'ملحقة', environment: 'قروي', district: 'أزيلال', commune: 'زاوية أحنصال', distance: 150, duration: 150 },
  { id: 'INST-006', name: 'إعدادية أفورار', code: 'F131', type: 'ثانوية إعدادية', environment: 'حضري', district: 'واويزغت', commune: 'أفورار', distance: 60, duration: 70 },
];

const MOCK_ADMIN_STAFF: AdminStaff[] = [
    { id: 'ADM-001', name: 'عبد الحق فوزي', institution: 'ثانوية الأطلس التأهيلية', commune: 'أزيلال البلدية', position: 'مدير', professionalPhone: '0523456793', whatsappPhone: '0612345682', notes: 'متصل بشكل دائم.' },
    { id: 'ADM-002', name: 'نادية كرم', institution: 'إعدادية تافسنا', commune: 'أيت تامليل', position: 'مدير', professionalPhone: '0523456794', whatsappPhone: '0612345683', notes: '' },
    { id: 'ADM-003', name: 'رشيد السملالي', institution: 'ثانوية الأطلس التأهيلية', commune: 'أزيلال البلدية', position: 'حارس عام', professionalPhone: '0523456795', whatsappPhone: '0612345684', notes: 'مسؤول عن الجناح أ.' },
    { id: 'ADM-004', name: 'كريمة بناني', institution: 'ثانوية ابن سينا', commune: 'ابزو', position: 'ناظر', professionalPhone: '0523456796', whatsappPhone: '0612345685', notes: 'مكلفة بالدراسة.' },
];

const MOCK_SERVICE_STAFF: ServiceStaff[] = [
    { id: 'SRV-001', name: 'عمر الزياني', position: 'رئيس مصلحة الشؤون الإدارية والمالية', professionalPhone: '0523456789', whatsappPhone: '0612345678', notes: 'متواجد بالمكتب أيام الإثنين والأربعاء.' },
    { id: 'SRV-002', name: 'جميلة فتحي', position: 'رئيسة مكتب التخطيط والخريطة المدرسية', professionalPhone: '0523456790', whatsappPhone: '0612345679', notes: '' },
    { id: 'SRV-003', name: 'مصطفى الوافي', position: 'رئيس مكتب الموارد البشرية', professionalPhone: '0523456791', whatsappPhone: '0612345680', notes: 'مسؤول عن ملفات الأساتذة.' },
    { id: 'SRV-004', name: 'سناء العلمي', position: 'مكلفة بالتوجيه التربوي', professionalPhone: '0523456792', whatsappPhone: '0612345681', notes: 'التواصل عبر الهاتف المهني فقط.' },
];


const App: React.FC = () => {
  const [inspections, setInspections] = useState<Inspection[]>(MOCK_INSPECTIONS);
  const [inspectors, setInspectors] = useState<Inspector[]>(MOCK_INSPECTORS);
  const [institutions, setInstitutions] = useState<Institution[]>(MOCK_INSTITUTIONS);
  const [professors, setProfessors] = useState<Professor[]>(MOCK_PROFESSORS);
  const [adminStaff, setAdminStaff] = useState<AdminStaff[]>(MOCK_ADMIN_STAFF);
  const [serviceStaff, setServiceStaff] = useState<ServiceStaff[]>(MOCK_SERVICE_STAFF);

  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [notification, setNotification] = useState<{ message: string; type: 'success' } | null>(null);
    const [bannerImage, setBannerImage] = useState(() => {
        return localStorage.getItem('platformBanner') || 'https://picsum.photos/seed/banner/1200/200';
    });
    const [mapImage, setMapImage] = useState(() => {
        return localStorage.getItem('mapViewImage') || 'https://i.imgur.com/g8u5U2j.png';
    });
  const [confirmationState, setConfirmationState] = useState<{
        isOpen: boolean;
        title: string;
        message: string;
        onConfirm: () => void;
    }>({
        isOpen: false,
        title: '',
        message: '',
        onConfirm: () => {},
    });


  useEffect(() => {
    if (notification) {
        const timer = setTimeout(() => {
            setNotification(null);
        }, 3000);
        return () => clearTimeout(timer);
    }
  }, [notification]);

  const inspectorsMap = useMemo(() => {
    return new Map(inspectors.map(inspector => [inspector.id, inspector]));
  }, [inspectors]);

  const professorsMap = useMemo(() => {
    return new Map(professors.map(prof => [prof.id, prof]));
  }, [professors]);

  const showNotification = (message: string, type: 'success' = 'success') => {
    setNotification({ message, type });
  };
  
  const showConfirmation = (title: string, message: string, onConfirm: () => void) => {
    setConfirmationState({ isOpen: true, title, message, onConfirm });
  };
  
  const closeConfirmation = () => {
    setConfirmationState({ ...confirmationState, isOpen: false });
  };
  
  const handleBannerChange = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
        const dataUrl = reader.result as string;
        setBannerImage(dataUrl);
        localStorage.setItem('platformBanner', dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleMapImageChange = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
        const dataUrl = reader.result as string;
        setMapImage(dataUrl);
        localStorage.setItem('mapViewImage', dataUrl);
    };
    reader.readAsDataURL(file);
  };

  // Inspection Handlers
  const handleAddInspection = (inspection: Omit<Inspection, 'id'>) => {
    const newInspection: Inspection = {
      id: `INS-${Date.now()}`,
      ...inspection,
    };
    setInspections(prev => [newInspection, ...prev]);
    showNotification('تم إضافة التفتيش بنجاح.');
  };
  const handleUpdateInspection = (updatedInspection: Inspection) => {
    setInspections(prev => prev.map(insp => insp.id === updatedInspection.id ? updatedInspection : insp));
    showNotification('تم تعديل التفتيش بنجاح.');
  };
  const handleDeleteInspection = (inspectionId: string) => {
      showConfirmation(
        'تأكيد الحذف',
        `هل أنت متأكد من حذف هذا التفتيش؟ لا يمكن التراجع عن هذا الإجراء.`,
        () => {
          setInspections(prev => prev.filter(insp => insp.id !== inspectionId));
          showNotification('تم حذف التفتيش بنجاح.');
        }
      );
  };

  // Institution Handlers
  const handleAddInstitution = (institutionData: Omit<Institution, 'id'>) => {
      const newInstitution: Institution = {
          id: `INST-${Date.now()}`,
          ...institutionData,
      };
      setInstitutions(prev => [newInstitution, ...prev]);
      showNotification('تم إضافة المؤسسة بنجاح.');
  };
  const handleUpdateInstitution = (updatedInstitution: Institution) => {
      setInstitutions(prev => prev.map(inst => inst.id === updatedInstitution.id ? updatedInstitution : inst));
      showNotification('تم تعديل المؤسسة بنجاح.');
  };
  const handleDeleteInstitutions = (ids: Set<string>) => {
      setInstitutions(prev => prev.filter(inst => !ids.has(inst.id)));
      showNotification(`تم حذف ${ids.size} ${ids.size > 1 ? 'مؤسسات' : 'مؤسسة'} بنجاح.`);
  };

  // Professor Handlers
    const handleAddProfessor = (data: Omit<Professor, 'id'>) => {
        const newItem: Professor = { id: `PROF-${Date.now()}`, ...data };
        setProfessors(prev => [newItem, ...prev]);
        showNotification('تم إضافة الأستاذ بنجاح.');
    };
    const handleUpdateProfessor = (updated: Professor) => {
        setProfessors(prev => prev.map(p => p.id === updated.id ? updated : p));
        showNotification('تم تعديل الأستاذ بنجاح.');
    };
    const handleDeleteProfessors = (ids: Set<string>) => {
        setProfessors(prev => prev.filter(p => !ids.has(p.id)));
        showNotification(`تم حذف ${ids.size} ${ids.size > 1 ? 'أساتذة' : 'أستاذ'} بنجاح.`);
    };
     const handleImportProfessors = (data: Omit<Professor, 'id'>[]) => {
        const newItems: Professor[] = data.map((p, i) => ({ id: `PROF-${Date.now()}-${i}`, ...p }));
        setProfessors(prev => [...newItems, ...prev]);
        showNotification(`تم استيراد ${data.length} من سجلات الأساتذة بنجاح.`);
    };

    // Admin Staff Handlers
    const handleAddAdminStaff = (data: Omit<AdminStaff, 'id'>) => {
        const newItem: AdminStaff = { id: `ADM-${Date.now()}`, ...data };
        setAdminStaff(prev => [newItem, ...prev]);
        showNotification('تم إضافة الإطار الإداري بنجاح.');
    };
    const handleUpdateAdminStaff = (updated: AdminStaff) => {
        setAdminStaff(prev => prev.map(d => d.id === updated.id ? updated : d));
        showNotification('تم تعديل الإطار الإداري بنجاح.');
    };
    const handleDeleteAdminStaff = (ids: Set<string>) => {
        setAdminStaff(prev => prev.filter(d => !ids.has(d.id)));
        showNotification(`تم حذف ${ids.size} ${ids.size > 1 ? 'أطر' : 'إطار'} بنجاح.`);
    };
    const handleImportAdminStaff = (data: Omit<AdminStaff, 'id'>[]) => {
        const newItems: AdminStaff[] = data.map((d, i) => ({ id: `ADM-${Date.now()}-${i}`, ...d }));
        setAdminStaff(prev => [...newItems, ...prev]);
        showNotification(`تم استيراد ${data.length} من سجلات الأطر الإدارية بنجاح.`);
    };

    // Inspector Handlers
    const handleAddInspector = (data: Omit<Inspector, 'id' | 'avatar'>) => {
        const newItem: Inspector = { id: `INSP-${Date.now()}`, avatar: `https://picsum.photos/seed/newinsp${Date.now()}/40/40`, ...data };
        setInspectors(prev => [newItem, ...prev]);
        showNotification('تم إضافة المفتش بنجاح.');
    };
    const handleUpdateInspector = (updated: Inspector) => {
        setInspectors(prev => prev.map(i => i.id === updated.id ? updated : i));
        showNotification('تم تعديل المفتش بنجاح.');
    };
    const handleDeleteInspectors = (ids: Set<string>) => {
        setInspectors(prev => prev.filter(i => !ids.has(i.id)));
        showNotification(`تم حذف ${ids.size} ${ids.size > 1 ? 'مفتشين' : 'مفتش'} بنجاح.`);
    };
    const handleImportInspectors = (data: Omit<Inspector, 'id' | 'avatar'>[]) => {
        const newItems: Inspector[] = data.map((insp, i) => ({ id: `INSP-${Date.now()}-${i}`, avatar: `https://picsum.photos/seed/newinsp${Date.now()}${i}/40/40`, ...insp }));
        setInspectors(prev => [...newItems, ...prev]);
        showNotification(`تم استيراد ${data.length} من سجلات المفتشين بنجاح.`);
    };

    // Service Staff Handlers
    const handleAddServiceStaff = (data: Omit<ServiceStaff, 'id'>) => {
        const newItem: ServiceStaff = { id: `SRV-${Date.now()}`, ...data };
        setServiceStaff(prev => [newItem, ...prev]);
        showNotification('تم إضافة الموظف بنجاح.');
    };
    const handleUpdateServiceStaff = (updated: ServiceStaff) => {
        setServiceStaff(prev => prev.map(s => s.id === updated.id ? updated : s));
        showNotification('تم تعديل الموظف بنجاح.');
    };
    const handleDeleteServiceStaff = (ids: Set<string>) => {
        setServiceStaff(prev => prev.filter(s => !ids.has(s.id)));
        showNotification(`تم حذف ${ids.size} ${ids.size > 1 ? 'موظفين' : 'موظف'} بنجاح.`);
    };
    const handleImportServiceStaff = (data: Omit<ServiceStaff, 'id'>[]) => {
        const newItems: ServiceStaff[] = data.map((s, i) => ({ id: `SRV-${Date.now()}-${i}`, ...s }));
        setServiceStaff(prev => [...newItems, ...prev]);
        showNotification(`تم استيراد ${data.length} من سجلات الموظفين بنجاح.`);
    };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard inspections={inspections} inspectorsMap={inspectorsMap} />;
      case 'educationalMemo':
        return <EducationalMemoPage />;
      case 'workProgram':
        return <WorkProgramPage />;
      case 'labManagement':
        return <LabManagementPage />;
      case 'inspections':
        return <InspectionsList 
                  inspections={inspections} 
                  inspectors={inspectors}
                  professors={professors}
                  professorsMap={professorsMap}
                  onAdd={handleAddInspection}
                  onUpdate={handleUpdateInspection}
                  onDelete={handleDeleteInspection}
                />;
      case 'institutionsList':
          return <InstitutionsListPage 
                    institutions={institutions}
                    onAdd={handleAddInstitution}
                    onUpdate={handleUpdateInstitution}
                    onDelete={handleDeleteInstitutions}
                    showConfirmation={showConfirmation}
                    bannerImage={bannerImage}
                 />;
      case 'mapView':
          return <MapView mapImage={mapImage} onMapImageChange={handleMapImageChange} />;
      case 'professors':
          return <ProfessorsListPage 
                    professors={professors}
                    institutions={institutions}
                    onAdd={handleAddProfessor}
                    onUpdate={handleUpdateProfessor}
                    onDelete={handleDeleteProfessors}
                    onImport={handleImportProfessors}
                    showConfirmation={showConfirmation}
                 />;
      case 'timetables':
          return <TimetablesPage 
                    professors={professors}
                    institutions={institutions}
                    onUpdateProfessor={handleUpdateProfessor}
                    showNotification={showNotification}
                 />;
      case 'adminStaff':
          return <AdminStaffListPage 
                    adminStaff={adminStaff}
                    onAdd={handleAddAdminStaff}
                    onUpdate={handleUpdateAdminStaff}
                    onDelete={handleDeleteAdminStaff}
                    onImport={handleImportAdminStaff}
                    showConfirmation={showConfirmation}
                 />;
      case 'existingInspectors':
          return <InspectorsListPage 
                    inspectors={inspectors}
                    onAdd={handleAddInspector}
                    onUpdate={handleUpdateInspector}
                    onDelete={handleDeleteInspectors}
                    onImport={handleImportInspectors}
                    showConfirmation={showConfirmation}
                 />;
      case 'services':
          return <ServicesListPage
                    serviceStaff={serviceStaff}
                    onAdd={handleAddServiceStaff}
                    onUpdate={handleUpdateServiceStaff}
                    onDelete={handleDeleteServiceStaff}
                    onImport={handleImportServiceStaff}
                    showConfirmation={showConfirmation}
                />;
      default:
        return <Dashboard inspections={inspections} inspectorsMap={inspectorsMap} />;
    }
  };
  
  const pageTitleMap: Record<View, string> = {
    dashboard: 'لوحة التحكم',
    educationalMemo: 'المذكرة التربوية',
    workProgram: 'برنامج العمل',
    labManagement: 'تدبير المختبرات',
    inspections: 'قائمة التفتيشات',
    institutionsList: 'لائحة المؤسسات التعليمية',
    mapView: 'خريطة المؤسسات التعليمية',
    professors: 'لائحة الأساتذة',
    timetables: 'جداول الحصص',
    adminStaff: 'لائحة الأطر الإدارية',
    existingInspectors: 'لائحة المفتشين',
    services: 'المصالح و الأقسام'
  };
  const pageTitle = pageTitleMap[currentView] || 'لوحة التحكم';

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 flex">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="flex-1 transition-all duration-300">
        {notification && (
            <div
                className={`fixed top-24 right-8 z-[100] p-4 rounded-lg shadow-lg text-white flex items-center ${notification.type === 'success' ? 'bg-sky-600' : 'bg-red-600'}`}
                role="alert"
            >
                <span className="font-medium ml-2">{notification.message}</span>
                <button onClick={() => setNotification(null)} className="text-xl font-bold leading-none">&times;</button>
            </div>
        )}
        <Header bannerImage={bannerImage} onBannerChange={handleBannerChange} />
        <div className="p-4 sm:p-6 lg:p-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-6">{pageTitle}</h1>
          {renderContent()}
        </div>
      </main>
      <ConfirmationModal
          isOpen={confirmationState.isOpen}
          onClose={closeConfirmation}
          onConfirm={confirmationState.onConfirm}
          title={confirmationState.title}
          message={confirmationState.message}
      />
    </div>
  );
}

export default App;