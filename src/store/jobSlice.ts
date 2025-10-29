import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Job } from '@/lib/localDB/types';

const jobSlice = createSlice({
  name: 'job',
  initialState: { jobs: [] as Job[] },
  reducers: {
    setJobs: (s, a: PayloadAction<Job[]>) => { s.jobs = a.payload; },
    addJob: (s, a: PayloadAction<Job>) => { s.jobs.push(a.payload); },
  },
});

export const { setJobs, addJob } = jobSlice.actions;
export default jobSlice.reducer;
