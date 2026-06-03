export type GccCountry = 'saudi' | 'uae' | 'qatar' | 'kuwait' | 'oman' | 'bahrain' | 'ethiopia';

export type SelectedLanguage = 'Amharic' | 'Oromo' | 'Somali' | 'Tigrinya' | 'English';

export interface PersonalInfo {
  fullName: string;
  dateOfBirth: string;
  nationality: string;
  maritalStatus: string;
  phone: string;
  email: string;
  passportStatus: string; // Passport validity/expiration
  passportNo?: string;
  healthStatement: string; // Fitness notice crucial for GCC
  religion?: string; // Optional but requested in GCC
  currentCity?: string; 
}

export interface WorkExperience {
  jobTitle: string;
  employerName: string;
  location: string;
  dateRange: string;
  bulletPoints: string[];
}

export interface Education {
  degreeOrLevel: string;
  institutionName: string;
  year: string;
}

export interface EnrichedSkills {
  languages: string[];
  technicalOrSpecial: string[];
  drivingLicense: string;
}

export interface CvSchema {
  personalInfo: PersonalInfo;
  professionalObjective: string;
  workExperience: WorkExperience[];
  education: Education[];
  skills: EnrichedSkills;
  references: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'advisor';
  text: string;
  timestamp: string;
}

export interface JobCategory {
  id: string;
  titleEn: string;
  titleAr: string;
  category: string;
}
