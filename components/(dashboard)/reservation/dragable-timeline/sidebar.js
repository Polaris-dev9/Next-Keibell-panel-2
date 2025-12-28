import React from 'react';

import RoomItem from './room-item';
import useTimelineStore from './store';

function TimelineSidebar({data = []}) {
  return (
    <>
      <div data-timeline-sidebar>
        {data.map(room => (
          <RoomItem key={room.id} room_pkid={room.id} room_name={room.name} />
        ))}
      </div>
    </>
  );
}

export default TimelineSidebar;
