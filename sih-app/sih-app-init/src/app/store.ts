import { configureStore } from '@reduxjs/toolkit';
import languageReducer from '../features/language/languageSlice';
import healthReducer from '../features/healthRecords/healthRecordsSlice';
import pharmacyReducer from '../features/pharmacy/pharmacySlice';

export const store = configureStore({
  reducer: {
    language: languageReducer,
    health: healthReducer,
    pharmacy: pharmacyReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;