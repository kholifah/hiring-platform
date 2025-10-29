import { configureStore } from '@reduxjs/toolkit';
import tableReducer from './tableSlice';
import userReducer from './userSlice';
import jobReducer from './jobSlice';
import candidateReducer from './candidateSlice';

export const store = configureStore({
  reducer: {
    table: tableReducer,
    user: userReducer,
    job: jobReducer,
    candidate: candidateReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
