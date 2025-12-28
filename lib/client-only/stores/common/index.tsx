import {create} from 'zustand';

interface ICommonStore {
  isSheetOpen: boolean;
  sheetData: any;
  sheetVariant: string;
  openSheet: (data: any) => void;
  closeSheet: () => void;
}

const initState = {
  isSheetOpen: false,
  sheetData: {},
  sheetVariant: 'default',
};

const useCommonStore = create<ICommonStore>(set => ({
  ...initState,
  openSheet: ({variant, data}) => {
    set({sheetData: data, sheetVariant: variant});
    set({isSheetOpen: true});
  },
  closeSheet: () =>
    set({isSheetOpen: false, sheetData: {}, sheetVariant: 'default'}),
}));

export default useCommonStore;
