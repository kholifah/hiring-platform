import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Candidate } from '@/lib/localDB/types';

const candidateSlice = createSlice({
  name: 'candidate',
  initialState: { list: [] as Candidate[] },
  reducers: {
    
    setCandidates: (s, a: PayloadAction<Candidate[]>) => { s.list = a.payload; }, 
    addCandidate: (s, a: PayloadAction<Candidate>) => { s.list.push(a.payload); },
  },
});

export const { setCandidates, addCandidate } = candidateSlice.actions;
export default candidateSlice.reducer;