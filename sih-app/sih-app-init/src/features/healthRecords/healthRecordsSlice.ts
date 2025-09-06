import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'health',
  initialState: { records: [] as any[] },
  reducers: {
    setRecords: (state, action) => { state.records = action.payload; },
    addRecord: (state, action) => { state.records.push(action.payload); }
  }
});

export const { setRecords, addRecord } = slice.actions;
export default slice.reducer;