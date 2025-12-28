import React from 'react';

import {ChevronLeft, ChevronRight} from 'lucide-react';
import moment from 'moment';

import useTimelineStore from './store';

function TimelineControl() {
  const {setFirstDay, setLastDay, startDateTime, endDateTime} =
    useTimelineStore();

  return (
    <div className="w-full h-14 border-r flex justify-evenly items-center border-b border-gray-400">
      <button
        onClick={() => {
          const newStart = moment.unix(startDateTime).subtract(7, 'days').unix();
          const newEnd = moment.unix(endDateTime).subtract(7, 'days').unix();
          setFirstDay(newStart);
          setLastDay(newEnd);
        }}
      >
        <ChevronLeft className="w-6 h-6 " />
      </button>
      <button
        onClick={() => {
          const newStart = moment.unix(startDateTime).add(7, 'days').unix();
          const newEnd = moment.unix(endDateTime).add(7, 'days').unix();
          setFirstDay(newStart);
          setLastDay(newEnd);
        }}
      >
        <ChevronRight className="w-6 h-6 " />
      </button>
    </div>
  );
}

export default TimelineControl;
