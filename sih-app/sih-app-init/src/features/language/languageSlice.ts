import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'language',
  initialState: 'en',
  reducers: {
    changeLanguage: (state, action: PayloadAction<string>) => action.payload
  }
});

export const { changeLanguage } = slice.actions;
export default slice.reducer;