import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ResumeAnalysis } from "../types/analysis";

interface AnalysisState {
  data: ResumeAnalysis | null;
  loading: boolean;
}

const initialState: AnalysisState = {
  data: null,
  loading: false,
};

const analysisSlice = createSlice({
  name: "analysis",
  initialState,
  reducers: {
    setAnalysis(state, action: PayloadAction<ResumeAnalysis>) {
      state.data = action.payload;
    },

    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },

    clearAnalysis(state) {
      state.data = null;
    },
  },
});

export const {
  setAnalysis,
  setLoading,
  clearAnalysis,
} = analysisSlice.actions;

export default analysisSlice.reducer;