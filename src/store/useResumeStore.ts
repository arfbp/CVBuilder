import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type ResumeData, initialResumeData } from '../types/resume';

interface ResumeState {
  // ... (keep interface same)
  id: string | null;
  title: string;
  data: ResumeData;
  currentStep: number;
  isSaving: boolean;
  lastSaved: Date | null;
  previewData: ResumeData;

  setResume: (id: string, title: string, data: ResumeData) => void;
  updateData: (data: Partial<ResumeData>) => void;
  updatePreviewData: (data: ResumeData) => void;
  setStep: (step: number) => void;
  setIsSaving: (isSaving: boolean) => void;
  setLastSaved: (date: Date) => void;
  reset: () => void;
}

export const useResumeStore = create<ResumeState>()(
  persist(
    (set) => ({
      id: null,
      title: "Untitled Resume",
      data: initialResumeData,
      previewData: initialResumeData,
      currentStep: 0,
      isSaving: false,
      lastSaved: null,

      setResume: (id, title, data) => set({ id, title, data, previewData: data }),
      updateData: (newData) => set((state) => ({ 
        data: { ...state.data, ...newData } 
      })),
      updatePreviewData: (previewData) => set({ previewData }),
      setStep: (currentStep) => set({ currentStep }),
      setIsSaving: (isSaving) => set({ isSaving }),
      setLastSaved: (lastSaved) => set({ lastSaved }),
      reset: () => set({ 
        id: null, 
        title: "Untitled Resume", 
        data: initialResumeData, 
        previewData: initialResumeData,
        currentStep: 0 
      }),
    }),
    {
      name: 'resume-storage',
    }
  )
);
