import React from 'react';
import {useDragLayer} from 'react-dnd';

import moment from 'moment';

import EventItem from './EventItem';

type DragLayerCollect = {
  isDragging: boolean;
  item: any;
  initialOffset: {x: number; y: number} | null;
  currentOffset: {x: number; y: number} | null;
};

export default function CustomDragLayer() {
  const layerStyles: React.CSSProperties = {
    position: 'fixed',
    pointerEvents: 'none',
    zIndex: 100,
    left: -64,
    top: 0,
    width: '100%',
    height: '100%',
    opacity: 0.8,
  };

  const {isDragging, item, initialOffset, currentOffset} = useDragLayer(
    monitor => {
      const dragging = monitor.isDragging();
      const itemType = monitor.getItemType();

      // Avoid touching native drag data (files/html) to prevent console warnings
      if (!dragging || itemType !== 'event') {
        return {
          isDragging: false,
          item: null,
          initialOffset: null,
          currentOffset: null,
        } as DragLayerCollect;
      }

      return {
        isDragging: true,
        item: monitor.getItem(),
        initialOffset: monitor.getInitialSourceClientOffset(),
        currentOffset: monitor.getSourceClientOffset(),
      } as DragLayerCollect;
    },
  );

  function getItemStyles(
    initialOffset: {x: number; y: number} | null,
    currentOffset: {x: number; y: number} | null,
  ) {
    if (!initialOffset || !currentOffset) {
      return {
        display: 'none',
      };
    }

    let {x, y} = currentOffset;

    x = initialOffset.x;

    const transform = `translate(${x}px, ${y}px)`;
    return {
      transform,
      WebkitTransform: transform,
    };
  }

  if (!isDragging) {
    return null;
  }
  const duration = moment
    .unix(item.item?.end)
    .diff(moment.unix(item.item?.start), 'days');

  return (
    <div
      style={{
        ...layerStyles,
        width: `${duration * 7}rem`,
      }}
    >
      <div style={getItemStyles(initialOffset, currentOffset)}>
        <EventItem {...item} />
      </div>
    </div>
  );
}
