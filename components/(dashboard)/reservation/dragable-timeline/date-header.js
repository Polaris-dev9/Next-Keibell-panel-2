import React from 'react';

import moment from 'moment';
import 'moment/locale/es';

import useTimelineStore from './store';

function DateHeader() {
  const {days} = useTimelineStore();

  return (
    <div className="flex h-14 max-h-14 ">
      {days.map((item, index) => {
        const day = item.day;
        const isToday = item.isToday;
        const isWeekend = [0, 6].includes(day.day());
        const bgColor = isToday
          ? 'bg-blue-100 '
          : isWeekend
            ? 'bg-gray-200'
            : '';
        return (
          <div
            key={index}
            className={`flex flex-col items-center bg-opacity-70 min-w-28 border-r border-r-gray-300 border-b border-b-gray-400 justify-center ${bgColor}`}
          >
            <div
              className={`text-sm leading-4 font-bold ${isToday ? '' : 'text-gray-700'}`}
            >
              {capitalize(day.format('ddd').replace('.', ''))}
            </div>
            <div
              className={`text-xs font-regular ${isToday ? '' : 'text-gray-500'}`}
            >
              {day.format('D MMM YY')}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const capitalize = string => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};

export default DateHeader;
