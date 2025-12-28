import {create} from 'zustand';

interface AlertDialogState {
  isOpen: boolean;
  title: string;
  description: string;
  onContinue: () => void | Promise<void>;
  onCancel?: () => void | Promise<void>;
  isLoading: boolean;
  open: (
    params: Omit<
      AlertDialogState,
      'isOpen' | 'open' | 'close' | 'isLoading' | 'setLoading'
    >,
  ) => void;
  close: () => void;
  setLoading: (isLoading: boolean) => void;
}

export const useAlertDialogStore = create<AlertDialogState>(set => ({
  isOpen: false,
  title: '',
  description: '',
  onContinue: async () => {},
  onCancel: async () => {},
  isLoading: false,
  open: params => set({isOpen: true, isLoading: false, ...params}),
  close: () => {
    set({isOpen: false, isLoading: false});
    document.body.style.pointerEvents = '';
  },
  setLoading: (isLoading: boolean) => set({isLoading}),
}));
