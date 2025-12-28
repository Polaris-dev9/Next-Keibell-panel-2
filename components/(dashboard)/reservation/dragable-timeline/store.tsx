import moment from 'moment';
import 'moment/locale/es';
import {create} from 'zustand';

import {getDaysArray} from './utils/dates';

const today = moment();
interface ITimelineStore {
  startDateTime: number;
  endDateTime: number;
  days: any[];
  data: any[];
  isGrabbing: boolean;
  setDays: () => void;
  setData: (data: any[]) => void;
  setFirstDay: (firstDay: number) => void;
  setLastDay: (lastDay: number) => void;
  setGrabbing: (isGrabbing: boolean) => void;
}

const initState = {
  startDateTime: moment().subtract(14, 'days').unix(),
  endDateTime: moment().add(14, 'days').unix(),
  days: [],
  isGrabbing: false,
  data: [],
};

const useTimelineStore = create<ITimelineStore>((set, get) => ({
  ...initState,
  setDays: () => {
    const days = getDaysArray(get().startDateTime, get().endDateTime);
    set({days});
  },
  setFirstDay: (firstDay: number) => {
    set({startDateTime: firstDay});
  },
  setLastDay: (lastDay: number) => {
    set({endDateTime: lastDay});
  },
  setData: (data: any[]) => {
    set({data});
  },
  setGrabbing: (isGrabbing: boolean) => {
    set({isGrabbing});
  },
}));

export default useTimelineStore;
