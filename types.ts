export type Language = 'fr' | 'ar' | 'en';

export interface AnalysisResult {
  markdown: string;
}

export interface AnalysisState {
  isLoading: boolean;
  error: string | null;
  result: AnalysisResult | null;
  imagePreview: string | null;
}
