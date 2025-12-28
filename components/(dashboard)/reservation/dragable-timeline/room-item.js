import React from 'react';

import BatteryIcon from '@/assets/svg/battery';
import Leaf from '@/assets/svg/leaf';

function RoomItem({room_pkid, room_name}) {
  const roomId =
    typeof room_pkid === 'string' ? parseInt(room_pkid, 16) : room_pkid;

  const isEco = roomId % 4 === 0;
  const isBattery = roomId % 4 !== 0 && roomId % 3 === 0;

  return (
    <div className="border-r pr-2 border-gray-400 flex w-full justify-end">
      <div
        className={`h-[4.5rem] w-full border py-1 rounded-xl flex flex-col items-center justify-center gap-1 ${
          !isEco && !isBattery && 'border-secondary-teal'
        } ${isEco && 'border-warning'} ${isBattery && 'border-error'}`}
      >
        <p className="text-[11px] leading-4 font-bold text-center break-words px-1">
          {room_name}
        </p>
        <div className="h-4 flex items-center justify-center">
          {isEco && <Leaf className="w-4 h-4" />}
          {isBattery && <BatteryIcon className="w-4 h-4" />}
        </div>
      </div>
    </div>
  );
}

export default RoomItem;
