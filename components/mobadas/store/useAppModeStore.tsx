import { create } from 'zustand';

type AppModeState = {
  isAdvanced: boolean;
  setIsAdvanced: (isAdvanced: boolean) => void;
}

export const useAppModeStore = create<AppModeState>((set) => ({
  isAdvanced: false,
  setIsAdvanced: (isAdvanced) => set({ isAdvanced }),
}));
