import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { User } from '@/lib/localDB/types';

const userSlice = createSlice({
  name: 'user',
  initialState: { current: null as User | null },
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.current = action.payload;
    },
  },
});

export const { setUser } = userSlice.actions;
export default userSlice.reducer;
