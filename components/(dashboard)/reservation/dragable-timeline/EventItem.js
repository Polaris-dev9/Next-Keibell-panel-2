import React, {useEffect} from 'react';
import {useDrag} from 'react-dnd';
import {getEmptyImage} from 'react-dnd-html5-backend';

import Reservation from './reservation';
import useTimelineStore from './store';

function EventItem({duration, title, day, item, isLocked}) {
  const {days, setData, data, setGrabbing, isGrabbing} = useTimelineStore();
  const [{isDragging}, drag, preview] = useDrag(
    () => ({
      type: 'event',
      item: () => ({item, duration, isLocked}),
      canDrag: !isLocked,
      collect: monitor => ({
        isDragging: !!monitor.isDragging(),
      }),
    }),
    [isLocked, item, duration],
  );

  useEffect(() => {
    setGrabbing(isDragging);
  }, [isDragging, setGrabbing]);

  useEffect(() => {
    preview(getEmptyImage());
  }, [preview]);

  return (
    <Reservation
      ref={isLocked ? null : drag}
      duration={duration}
      isDragging={isDragging}
      isLocked={isLocked}
      item={item}
    />
  );
}

export default EventItem;
