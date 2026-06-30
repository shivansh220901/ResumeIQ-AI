import AsyncStorage from "@react-native-async-storage/async-storage";
import { ResumeAnalysis } from "../types/analysis";

const ANALYSIS_HISTORY_KEY = "ANALYSIS_HISTORY";

export interface AnalysisHistoryItem {
  id: string;
  fileName: string;
  uploadedAt: string;
  atsScore: number;
  analysis: ResumeAnalysis;
}

export const StorageService = {
  async saveAnalysis(item: AnalysisHistoryItem) {
    try {
      const existing = await this.getAnalysisHistory();

      const updated = [item, ...existing].slice(0, 20);

      await AsyncStorage.setItem(
        ANALYSIS_HISTORY_KEY,
        JSON.stringify(updated)
      );
    } catch (error) {
      console.log("Save Error", error);
    }
  },

  async getAnalysisHistory(): Promise<
    AnalysisHistoryItem[]
  > {
    try {
      const data = await AsyncStorage.getItem(
        ANALYSIS_HISTORY_KEY
      );

      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  async clearHistory() {
    await AsyncStorage.removeItem(
      ANALYSIS_HISTORY_KEY
    );
  },
};