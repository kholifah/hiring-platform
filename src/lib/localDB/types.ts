
export type RequirementMode = 'Mandatory' | 'Optional' | 'Off';


export const initialRequirementFields = {
  fullName: null,
  photoProfile: null,
  gender: null,
  domicile: null,
  email: null,
  phoneNumber: null,
  linkedinLink: null,
  dateOfBirth: null,
};


export interface JobRequirement {
  field: keyof typeof initialRequirementFields;
  mode: RequirementMode;
}

export interface SalaryRange {
  min: number;
  max: number;
  currency: string;
  display_text: string;
}

export interface Job {
  id: string;
  slug: string;
  title: string;
  status: 'active' | 'inactive' | 'draft';
  job_type?: string;
  description?: string;
  candidate_needed?: number;
  salary_range: SalaryRange;
  created_at?: string;
  requirements?: JobRequirement[];
  company?: string;
  location?: string;
}

export interface Candidate {
  id: string;
  jobId: string;
  full_name: string;
  email: string;
  phone: string;
  gender: string;
  domicile?: string;
  linkedin_link?: string;
  date_of_birth?: string;
  photo_url?: string;
}

export interface User {
  id: string;
  email: string;
  password?: string;
  role: 'admin' | 'candidate';
}
