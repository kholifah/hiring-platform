import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Column { key: string; label: string; width: number; }

interface TableState { columns: Column[] }

const initialState: TableState = {
  columns: [
    { key: 'full_name', label: 'Full Name', width: 180 },
    { key: 'email', label: 'Email', width: 200 },
    { key: 'phone', label: 'Phone', width: 140 },
    { key: 'gender', label: 'Gender', width: 100 },
  ],
};

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    resizeColumn: (state, action: PayloadAction<{ key: string; width: number }>) => {
      const col = state.columns.find(c => c.key === action.payload.key);
      if (col) col.width = action.payload.width;
    },
  },
});

export const { resizeColumn } = tableSlice.actions;
export default tableSlice.reducer;
