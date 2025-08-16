import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Define specific types for calculator history
export interface CalculatorHistoryEntry {
  id: string;
  type: string;
  inputs: Record<string, string | number | boolean>;
  result: {
    value: number;
    grade?: string;
    accuracy?: number;
    [key: string]: string | number | boolean | undefined;
  };
  timestamp: number;
}

export interface UserPreferences {
  showFormulas: boolean;
  defaultBoard: string;
  saveHistory: boolean;
}

interface GlobalState {
  // UI State
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  
  // Calculator History
  calculatorHistory: CalculatorHistoryEntry[];
  addToHistory: (entry: Omit<CalculatorHistoryEntry, 'timestamp'>) => void;
  clearHistory: () => void;
  
  // User Preferences
  preferences: UserPreferences;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  
  // Performance tracking
  lastCalculationTime: number;
  setLastCalculationTime: (time: number) => void;
}

export const useGlobalStore = create<GlobalState>()(
  persist(
    (set, get) => ({
      // UI State
      sidebarOpen: false,
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      
      // Calculator History
      calculatorHistory: [],
      addToHistory: (entry) => {
        const { saveHistory } = get().preferences;
        if (!saveHistory) return;
        
        set((state) => ({
          calculatorHistory: [
            { ...entry, timestamp: Date.now() },
            ...state.calculatorHistory.slice(0, 49) // Keep last 50
          ]
        }));
      },
      clearHistory: () => set({ calculatorHistory: [] }),
      
      // User Preferences
      preferences: {
        showFormulas: true,
        defaultBoard: 'cbse',
        saveHistory: true,
      },
      updatePreferences: (prefs) => set((state) => ({
        preferences: { ...state.preferences, ...prefs }
      })),
      
      // Performance tracking
      lastCalculationTime: 0,
      setLastCalculationTime: (time) => set({ lastCalculationTime: time }),
    }),
    {
      name: 'exam-calc-store',
      partialize: (state) => ({
        preferences: state.preferences,
        calculatorHistory: state.calculatorHistory,
      }),
    }
  )
);
