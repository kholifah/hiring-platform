'use client';
import { useEffect, useState } from 'react';
import { Job, Candidate } from './types';
import { getData, setData } from '../utils';
import { seedDefaultUsers, seedDefaultJobs, seedDefaultCandidates } from './seed';

const LS_KEYS = {
  jobs: 'mock_jobs',
  candidates: 'mock_candidates',
};

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export function useMockDB() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function initData() {
      // 1️⃣ Seed mock data (only runs once per browser)
      seedDefaultUsers();
      seedDefaultJobs();
      seedDefaultCandidates();

    
      await delay(100);

    
      const storedJobs = getData<Job>(LS_KEYS.jobs);
      const storedCandidates = getData<Candidate>(LS_KEYS.candidates);

      console.log('[useMockDB] Loaded jobs:', storedJobs);
      console.log('[useMockDB] Loaded candidates:', storedCandidates);

      setJobs(storedJobs);
      setCandidates(storedCandidates);
      setLoading(false);
    }

    initData();
  }, []);

  function addJob(job: Job) {
    const updated = [...jobs, job];
    setJobs(updated);
    setData(LS_KEYS.jobs, updated);
  }

  function getJobById(id: string): Job | undefined {
    return jobs.find((j) => j.id === id);
  }

  function getCandidatesByJob(jobId: string): Candidate[] {
    const list = candidates.filter((c) => c.jobId === jobId);
    console.log(`[useMockDB] getCandidatesByJob(${jobId}) →`, list);
    return list;
  }

  function addCandidate(candidate: Candidate) {
    const updated = [...candidates, candidate];
    setCandidates(updated);
    setData(LS_KEYS.candidates, updated);
  }

  return {
    jobs,
    candidates,
    loading,
    addJob,
    addCandidate,
    getJobById,
    getCandidatesByJob,
  };
}
