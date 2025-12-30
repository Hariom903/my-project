import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import dairyReducer from './slices/dairySlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dairy: dairyReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
