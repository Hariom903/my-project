import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface MilkEntry {
  id: number;
  date: string;
  liters: number;
  fat: number;
  amount: number | null;
}

export interface DairyState {
  entries: MilkEntry[];
  isLoading: boolean;
  error: string | null;
}

const initialState: DairyState = {
  entries: [],
  isLoading: false,
  error: null,
};

const dairySlice = createSlice({
  name: 'dairy',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setEntries: (state, action: PayloadAction<MilkEntry[]>) => {
      state.entries = action.payload;
      state.error = null;
    },
    addEntry: (state, action: PayloadAction<MilkEntry>) => {
      state.entries.push(action.payload);
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { setLoading, setEntries, addEntry, setError, clearError } = dairySlice.actions;
export default dairySlice.reducer;
