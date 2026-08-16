import { create } from 'zustand';

interface SavedState {
  savedIds: string[];
  toggleSave: (id: string) => void;
  isSaved: (id: string) => boolean;
}

const getInitialSaved = (): string[] => {
  try {
    const saved = localStorage.getItem('wanderlust_saved_destinations');
    return saved ? JSON.parse(saved) : ['santorini-greece', 'maldives-overwater-paradise'];
  } catch {
    return ['santorini-greece'];
  }
};

export const useSavedStore = create<SavedState>((set, get) => ({
  savedIds: getInitialSaved(),

  toggleSave: (id: string) => {
    const current = get().savedIds;
    const exists = current.includes(id);
    const updated = exists ? current.filter((item) => item !== id) : [...current, id];
    localStorage.setItem('wanderlust_saved_destinations', JSON.stringify(updated));
    set({ savedIds: updated });
  },

  isSaved: (id: string) => {
    return get().savedIds.includes(id);
  },
}));
