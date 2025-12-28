import React from 'react';

import 'moment/locale/es';

import {cn} from '@/lib/utils';

import useTimelineStore from './store';
import TodayMarker from './today-marker';

function SectionHeader({className}) {
  const {days} = useTimelineStore();

  return (
    <div className="flex h-6 max-h-6 overflow-hidden">
      {days.map((item, index) => {
        const day = item.day;
        const isToday = item.isToday;
        return (
          <div
            key={index}
            className={cn(
              `flex flex-col border-r border-r-transparent
               items-center bg-opacity-70 min-w-28 max-w-28 overflow-visible border-b border-y-gray-400 justify-center relative`,
              className,
            )}
          >
            {isToday && <TodayMarker />}
          </div>
        );
      })}
    </div>
  );
}

export default SectionHeader;
