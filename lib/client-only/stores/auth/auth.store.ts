import {create} from 'zustand';

export const useAuthStore = create<{
  idToken: string | null;
  setIdToken: (idToken: string) => void;
}>(set => ({
  idToken: null,
  setIdToken: (idToken: string) => set({idToken}),
}));
