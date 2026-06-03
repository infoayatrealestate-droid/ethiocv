import { GccCountry, JobCategory, SelectedLanguage, CvSchema } from "./types";

export interface CountryConfig {
  id: GccCountry;
  nameEn: string;
  nameAr: string;
  flag: string;
  accentClass: string;
  accentTextClass: string;
  description: string;
}

export const GCC_COUNTRIES: CountryConfig[] = [
  {
    id: 'saudi',
    nameEn: 'Saudi Arabia',
    nameAr: 'المملكة العربية السعودية',
    flag: '🇸🇦',
    accentClass: 'border-l-4 border-emerald-600',
    accentTextClass: 'text-emerald-700',
    description: 'Aligned with Vision 2030, emphasizing shift readiness, security compliance, high work ethic, and loyalty.'
  },
  {
    id: 'uae',
    nameEn: 'United Arab Emirates (UAE)',
    nameAr: 'الإمارات العربية المتحدة',
    flag: '🇦🇪',
    accentClass: 'border-l-4 border-indigo-600',
    accentTextClass: 'text-indigo-700',
    description: 'Dynamic and achievement-focused. Emphasizes modern service vocabulary, customer care, and quick-learning profile.'
  },
  {
    id: 'qatar',
    nameEn: 'Qatar',
    nameAr: 'دولة قطر',
    flag: '🇶🇦',
    accentClass: 'border-l-4 border-rose-800',
    accentTextClass: 'text-rose-800',
    description: 'Post-world-cup boom. Tailored for logistics, teamwork capabilities, fast-paced coordination, and multicultural adaptability.'
  },
  {
    id: 'kuwait',
    nameEn: 'Kuwait',
    nameAr: 'دولة الكويت',
    flag: '🇰🇼',
    accentClass: 'border-l-4 border-amber-600',
    accentTextClass: 'text-amber-700',
    description: 'Conservative traditional hierarchy. Highlights absolute reliability, strong personal dedication, and respect for organizational rules.'
  },
  {
    id: 'oman',
    nameEn: 'Oman',
    nameAr: 'سلطنة عُمان',
    flag: '🇴🇲',
    accentClass: 'border-l-4 border-red-600',
    accentTextClass: 'text-red-700',
    description: 'Centered on adaptability and supportive collaboration with the Omani workforce, showing loyalty and modesty.'
  },
  {
    id: 'bahrain',
    nameEn: 'Bahrain',
    nameAr: 'مملكة البحرين',
    flag: '🇧🇭',
    accentClass: 'border-l-4 border-rose-600',
    accentTextClass: 'text-rose-600',
    description: 'Modern liberal market. Hospitality-focused, highlighting multi-language capabilities and basic Arabic enthusiasm.'
  },
  {
    id: 'ethiopia',
    nameEn: 'Ethiopia (Local Market)',
    nameAr: 'إثيوبيا',
    flag: '🇪🇹',
    accentClass: 'border-l-4 border-yellow-500',
    accentTextClass: 'text-yellow-600',
    description: 'Bilingual domestic job market focus. Tailored for Ethiopian corporate recruiters, private banks, NGOs, and government agencies in Addis Ababa and beyond.'
  }
];

export const JOB_CATEGORIES: JobCategory[] = [
  { id: 'security', titleEn: 'Security Guard', titleAr: 'حارس أمن', category: 'Services' },
  { id: 'driver', titleEn: 'Driver (Light / Heavy Cargo)', titleAr: 'سائق', category: 'Logistics' },
  { id: 'nurse', titleEn: 'Staff Nurse / Medical Assistant', titleAr: 'ممرض/ممرضة', category: 'Healthcare' },
  { id: 'accountant', titleEn: 'Accountant', titleAr: 'محاسب', category: 'Finance' },
  { id: 'sales', titleEn: 'Sales Representative / Retail', titleAr: 'مندوب مبيعات', category: 'Commerce' },
  { id: 'cleaner', titleEn: 'Professional Cleaner / Custodian', titleAr: 'عامل نظافة', category: 'Services' },
  { id: 'construction', titleEn: 'Construction Support Specialist', titleAr: 'عامل بناء', category: 'Technical' },
  { id: 'electrician', titleEn: 'Electrician', titleAr: 'كهربائي', category: 'Technical' },
  { id: 'plumber', titleEn: 'Plumber', titleAr: 'سباك', category: 'Technical' },
  { id: 'cook', titleEn: 'Head Cook / Chef Assistant', titleAr: 'طباخ', category: 'Hospitality' },
  { id: 'hospitality', titleEn: 'Hotel & Hospitality Staff', titleAr: 'موظف فندق', category: 'Hospitality' },
  { id: 'domestic', titleEn: 'Domestic Helper / Housekeeper', titleAr: 'عاملة منزلية', category: 'Services' },
  { id: 'it', titleEn: 'IT & Computer Technician', titleAr: 'تقنية معلومات', category: 'Technical' },
  { id: 'teacher', titleEn: 'Primary School Teacher', titleAr: 'مدرس/مدرسة', category: 'Education' },
  { id: 'other', titleEn: 'Other Specialized Worker', titleAr: 'عامل متخصص', category: 'Other' }
];

export const DEFAULT_CV_STATE: CvSchema = {
  personalInfo: {
    fullName: "ABABE BEKELE TADESSE",
    dateOfBirth: "12-Sep-1996",
    nationality: "Ethiopian",
    maritalStatus: "Single",
    phone: "+251 912 345678",
    email: "ababe.bekele@outlook.com",
    passportStatus: "Ethiopian Passport (Valid until Jun 2031)",
    healthStatement: "Physically fit, active, and certified in excellent health",
    religion: "Christian",
    currentCity: "Addis Ababa"
  },
  professionalObjective: "Motivated and disciplined professional aiming to apply comprehensive training, rigorous attention to regulatory procedures, and strong physical resilience to support demanding security operations in Saudi Arabia. Eager to align with modern corporate standards and demonstrate extreme honesty, sobriety, and reliability under shift constraints.",
  workExperience: [
    {
      jobTitle: "Senior Security Warden / Supervisor",
      employerName: "Universal Asset Protection Services",
      location: "Addis Ababa, Ethiopia",
      dateRange: "Mar 2022 - Apr 2026",
      bulletPoints: [
        "Monitored incoming/outgoing vehicles and assets, implementing rigorous passport and ID validation to ensure absolute facility security.",
        "Conducted perimeter foot patrols of the corporate logistics center, identifying and logging safety and hazard risks immediately.",
        "Coordinated with emergency teams during fire drill practices, maintaining a highly trained, calm demeanor under duress.",
        "Prepared daily patrol logs on shift activities, communicating report breakdowns clearly to security administration."
      ]
    },
    {
      jobTitle: "Security Guard Assistant (Appreciate)",
      employerName: "Midway Commercial Complex",
      location: "Debre Birhan, Ethiopia",
      dateRange: "Jan 2020 - Feb 2022",
      bulletPoints: [
        "Welcomed 300+ guests and shoppers daily, answering general parking directions with a respectful, positive approach.",
        "Maintained safe gate operational control, collaborating actively to protect merchandise from shoplifting threats.",
        "Demonstrated absolute sobriety, punctuality, and discipline across intensive late-night 12-hour weekend shifts."
      ]
    }
  ],
  education: [
    {
      degreeOrLevel: "Technical Diploma / Security Operations Training",
      institutionName: "Federal Technical School",
      year: "2019"
    },
    {
      degreeOrLevel: "Ethiopian Secondary High School Certificate",
      institutionName: "Bole Secondary High School",
      year: "2018"
    }
  ],
  skills: {
    languages: ["English (Conversational)", "Amharic (Native)", "Arabic (Basic / Greeting Enthusiast)"],
    technicalOrSpecial: [
      "Perimeter surveillance & drone logs",
      "First aid and basic emergency evacuation control",
      "Conflict de-escalation & public interaction",
      "Physical guard shielding & shift resilience"
    ],
    drivingLicense: "Ethiopian Driving License (Dry Cargo / Level 2 Active)"
  },
  references: "Excellent formal references from former military supervisor and building complex manager available upon immediate request."
};

export const CHAT_GREETINGS: Record<SelectedLanguage, { greeting: string; guidance: string }> = {
  Amharic: {
    greeting: "እንኳን ደህና መጡ! EthioCV ለሥራ ፈላጊ ኢትዮጵያውያን ፕሮፌሽናል የእንግሊዝኛ ሲቪ ለመሥራት የሚያግዝ መተግበሪያ ነው። በኢትዮጵያ ወይም ወደ GCC አገሮች (ሳዑዲ አረቢያ፣ UAE...) ሥራ ለማግኘት ተዘጋጁ።",
    guidance: "እባክዎን የሚፈልጉትን የአረብ ሀገር እና የሥራ መደብ ይምረጡ። ከዚያም የእርስዎን የግል መረጃ፣ የትምህርት እና የሥራ ልምድ እንዲተነትኑ ይርዱኝ።"
  },
  Oromo: {
    greeting: "Baga nagaan dhuftan! EthioCV hojii-barbaaddota Itoophiyaaf CV afaan Inglizii fi xalayaa seensaa haala biyyoota Galaana Arabbaa (GCC) ykn gabaa biyya keessaa gahumsa qabuun qopheessuuf isin gargaara.",
    guidance: "Maaloo biyya hojjachuu barbaaddanii fi gosa hojii filadhaa. Sana booda odeeffannoo dhuunfaa keessanii fi muuxannoo keessan tokko tokkoon gabaasaa."
  },
  Somali: {
    greeting: "Ku soo dhowaada EthioCV! App-kan wuxuu ka caawiyaa shaqo-doonka Itoobiyaanka ah inay helaan CV-yo Ingiriis ah oo heer sare ah oo loogu talagalay shaqooyinka wadamada Khaliijka ama gudaha Itoobiya.",
    guidance: "Fadlan dooro dalka iyo shaqada aad rabto. Kadibna nala wadaag macluumaadkaaga gaarka ah si aan kuugu habeyno CV-gaaga."
  },
  Tigrinya: {
    greeting: "እንቋዕ ብደሓን መጻእኩም! EthioCV ንኢትዮጵያውያን ስራሕ ተደለይቲ ናብ ሃገራት ወሽመጥ ዓረብ (GCC) ንወጻእን ወይ ድማ ኣብ ውሽጢ ዓዲ (ኢትዮጵያ) ንምልኣኽ ዝሕግዝ ፕሮፌሽናል ናይ እንግሊዝኛ ሲቪን ሽፋን ደብዳቤን ንምድላው ዝተዳለወ እዩ።",
    guidance: "በጃኹም ዝደለይዎ ሃገርን ዓይነት ስራሕን ይምረጡ። ድሕሪኡ ውልቃዊ ሓበሬታኹምን ናይ ስራሕ ልምድኹምን ክትነግሩኒ ይምረጽ።"
  },
  English: {
    greeting: "Welcome to EthioCV! We help Ethiopian job seekers create premium, perfectly formatted English CVs and Cover Letters optimized for local Ethiopian organizations and GCC labor markets (Saudi Arabia, UAE, Qatar, etc.).",
    guidance: "Please select your target country and desired job category. Then, chat with me or edit the form directly to customize your professional profile!"
  }
};
