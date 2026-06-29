import { create } from 'zustand'

interface UIState {
  isNominationModalOpen: boolean
  setNominationModal: (open: boolean) => void
}

export const useUIStore = create<UIState>((set) => ({
  isNominationModalOpen: false,
  setNominationModal: (open) => set({ isNominationModalOpen: open }),
}))
