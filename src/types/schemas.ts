
export type SalaryRange = { min: number; max: number; currency: string; display_text: string };
export type ListCard = { badge: string; started_on_text: string; cta: string };

export type Job = {
  id: string;
  slug: string;
  title: string;
  department?: string;
  status: 'active' | 'inactive' | 'draft' | string;
  salary_range?: SalaryRange;
  list_card?: ListCard;
  created_at?: string;
};

export type FieldDef = { key: string; validation?: { required?: boolean } };
export type Section = { title: string; fields: FieldDef[] };

export type JobConfiguration = {
  job_id: string;
  application_form: { sections: Section[] };
};

export type CandidateAttribute = { key: string; label: string; value: string; order: number };

export type Candidate = {
  id: string;
  job_id: string;
  attributes: CandidateAttribute[];
  created_at?: string;
};

export type User = { id: string; email: string; password?: string; role: 'admin' | 'applicant' };
