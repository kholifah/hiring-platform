// src/lib/localDB/seed.ts
import { setData, getData } from '../utils';
import type { Job, Candidate, User } from './types';

const LS_KEYS = {
  jobs: 'mock_jobs',
  candidates: 'mock_candidates',
  users: 'mock_users',
};

// --- SEED USERS ---
export function seedDefaultUsers() {
  const existing = getData<User>(LS_KEYS.users);
  if (existing.length) return;

  const defaults: User[] = [
    {
      id: 'admin-001',
      email: 'admin@hiringplatform.com',
      password: 'admin123',
      role: 'admin',
    },
    {
      id: 'candidate-001',
      email: 'employee@hiringplatform.com',
      password: 'employee123',
      role: 'candidate',
    },
  ];

  setData(LS_KEYS.users, defaults);
}

// --- SEED JOBS ---
export function seedDefaultJobs() {
  const existing = getData<Job>(LS_KEYS.jobs);
  if (existing.length) return;

  const defaults: Job[] = [
    {
      id: 'job-001',
      slug: 'frontend-developer',
      title: 'Front End Developer',
      status: 'active',
      job_type: 'Full-time',
      company: 'Hiring Platform',
      location: 'Jakarta',
      candidate_needed: 2,
      created_at: '2025-10-01',
      salary_range: {
        min: 7000000,
        max: 8000000,
        currency: 'IDR',
        display_text: 'Rp 7.000.000 - Rp 8.000.000',
      },
      description: `
        - Develop, test, and maintain responsive, high-performance web applications.
        - Collaborate with UI/UX designers to translate wireframes into functional code.
        - Ensure cross-browser compatibility and optimize applications for maximum speed.
      `,
    },
    {
      id: 'job-002',
      slug: 'frontend-developer',
      title: 'Front End Developer',
      status: 'active',
      job_type: 'Full-time',
      company: 'Hiring Platform',
      location: 'Bandung',
      candidate_needed: 2,
      created_at: '2025-10-01',
      salary_range: {
        min: 9000000,
        max: 10000000,
        currency: 'IDR',
        display_text: 'Rp 9.000.000 - Rp 10.000.000',
      },
      description: `
        - Develop, test, and maintain responsive, high-performance web applications.
        - Collaborate with UI/UX designers to translate wireframes into functional code.
        - Ensure cross-browser compatibility and optimize applications for maximum speed.
      `,
    },
  ];

  setData(LS_KEYS.jobs, defaults);
}

// --- SEED CANDIDATES ---
export function seedDefaultCandidates() {
  const existing = getData<Candidate>(LS_KEYS.candidates);
  if (existing.length) return;

  const defaults: Candidate[] = [
    {
      id: 'cand-001',
      jobId: 'job-001',
      full_name: 'Aurelia Yuki',
      email: 'aurelia@example.com',
      phone: '081234567890',
      gender: 'Female',
      domicile: 'Jakarta',
      linkedin_link: 'https://linkedin.com/in/aurelia',
      date_of_birth: '1998-01-01',
      photo_url: '/avatars/female-1.png',
    },
    {
      id: 'cand-002',
      jobId: 'job-001',
      full_name: 'Dimas Pratama',
      email: 'dimas@example.com',
      phone: '081289764321',
      gender: 'Male',
      domicile: 'Bandung',
      linkedin_link: 'https://linkedin.com/in/dimas',
      date_of_birth: '1997-05-03',
      photo_url: '/avatars/male-1.png',
    },
  ];

  setData(LS_KEYS.candidates, defaults);
}

