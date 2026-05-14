export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  jobTitle: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
}

export interface Project {
  id: string;
  name: string;
  link: string;
  description: string;
  startDate?: string;
  endDate?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  startDate: string;
  endDate: string;
  link: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
}

export interface SectionVisibility {
  summary: boolean;
  experiences: boolean;
  education: boolean;
  projects: boolean;
  skills: boolean;
  certifications: boolean;
  achievements: boolean;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  experiences: Experience[];
  education: Education[];
  projects: Project[];
  skills: Skill[];
  certifications: Certification[];
  achievements: Achievement[];
  summary: string;
  sectionVisibility: SectionVisibility;
}

export interface Resume {
  id: string;
  userId: string;
  title: string;
  data: ResumeData;
  createdAt: string;
  updatedAt: string;
}

export const initialResumeData: ResumeData = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    jobTitle: "",
  },
  experiences: [],
  education: [],
  projects: [],
  skills: [],
  certifications: [],
  achievements: [],
  summary: "",
  sectionVisibility: {
    summary: true,
    experiences: true,
    education: true,
    projects: true,
    skills: true,
    certifications: true,
    achievements: true,
  },
};
