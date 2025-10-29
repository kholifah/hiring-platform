// lib/dataService.ts
import { Job, JobConfiguration, Candidate, User } from '@/types/schemas';

const KEY = {
  JOBS: 'rs_jobs',
  JOB_CONFIGS: 'rs_job_configs',
  CANDIDATES: 'rs_candidates',
  USERS: 'rs_users',
  CURRENT: 'rs_current_user'
};

function read<T>(k: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  const raw = localStorage.getItem(k);
  return raw ? JSON.parse(raw) as T : fallback;
}
function write<T>(k: string, v: T) { if (typeof window !== 'undefined') localStorage.setItem(k, JSON.stringify(v)); }

export const JobAPI = {
  list(): Job[] { return read<Job[]>(KEY.JOBS, []); },
  get(id: string) { return this.list().find(j => j.id === id); },
  create(job: Job) {
    const arr = this.list(); arr.unshift(job); write(KEY.JOBS, arr); return job;
  },
  update(id: string, patch: Partial<Job>) {
    const arr = this.list(); const idx = arr.findIndex(j => j.id === id); if (idx === -1) return null;
    arr[idx] = { ...arr[idx], ...patch }; write(KEY.JOBS, arr); return arr[idx];
  }
};

export const ConfigAPI = {
  get(job_id: string) { return read<JobConfiguration[]>(KEY.JOB_CONFIGS, []).find(c => c.job_id === job_id); },
  create(cfg: JobConfiguration) { const arr = read<JobConfiguration[]>(KEY.JOB_CONFIGS, []); arr.push(cfg); write(KEY.JOB_CONFIGS, arr); return cfg; },
  update(job_id: string, cfg: JobConfiguration) {
    const arr = read<JobConfiguration[]>(KEY.JOB_CONFIGS, []); const idx = arr.findIndex(c => c.job_id === job_id);
    if (idx === -1) { arr.push(cfg); write(KEY.JOB_CONFIGS, arr); return cfg; }
    arr[idx] = cfg; write(KEY.JOB_CONFIGS, arr); return cfg;
  }
};

export const CandidateAPI = {
  list(): Candidate[] { return read<Candidate[]>(KEY.CANDIDATES, []); },
  byJob(job_id: string) { return this.list().filter(c => c.job_id === job_id); },
  create(c: Candidate) { const arr = this.list(); arr.unshift(c); write(KEY.CANDIDATES, arr); return c; }
};

export const AuthAPI = {
  register(email: string, password: string, role: 'admin'|'applicant' = 'applicant') {
    const users = read<User[]>(KEY.USERS, []);
    if (users.find(u => u.email === email)) throw new Error('User exists');
    const user: User = { id: 'u_'+Date.now(), email, password, role };
    users.push(user); write(KEY.USERS, users); write(KEY.CURRENT, user); return user;
  },
  login(email: string, password: string) {
    const users = read<User[]>(KEY.USERS, []);
    const u = users.find(x => x.email === email && x.password === password);
    if (!u) throw new Error('Invalid credentials');
    write(KEY.CURRENT, u); return u;
  },
  logout() { write(KEY.CURRENT, null); },
  current(): User | null { return read<User | null>(KEY.CURRENT, null); },
  seedSampleData() {
    if (read(KEY.JOBS, []).length > 0) return;
    
    const job = {
      id: 'job_20251001_0001',
      slug: 'frontend-developer',
      title: 'Frontend Developer',
      status: 'active',
      salary_range: { min: 7000000, max: 8000000, currency: 'IDR', display_text: 'Rp7.000.000 - Rp8.000.000' },
      list_card: { badge: 'Active', started_on_text: 'started on 1 Oct 2025', cta: 'Manage Job' },
      created_at: new Date().toISOString()
    } as Job;
    JobAPI.create(job);
    ConfigAPI.create({
      job_id: job.id,
      application_form: {
        sections: [
          { title: 'Minimum Profile Information Required', fields: [
            { key: 'full_name', validation: { required: true } },
            { key: 'photo_profile', validation: { required: true } },
            { key: 'gender', validation: { required: true } },
            { key: 'domicile', validation: { required: false } },
            { key: 'email', validation: { required: true } },
            { key: 'phone_number', validation: { required: true } },
            { key: 'linkedin_link', validation: { required: true } },
            { key: 'date_of_birth', validation: { required: false } }
          ] }
        ]
      }
    });
    
    const users = read<User[]>(KEY.USERS, []);
    if (!users.find(u=>u.email==='admin@example.com')) {
      users.push({ id: 'u_admin', email:'admin@example.com', password: 'admin123', role: 'admin' });
      write(KEY.USERS, users);
    }
  }
};
