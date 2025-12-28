import React from 'react';
import {useDrop} from 'react-dnd';

import moment, {duration} from 'moment';
import 'moment/locale/es';

import {useAlertDialogStore} from '@/lib/client-only/stores/alert-dialog';
import {updateReservationRoom} from '@/lib/server-only/reservations/server-actions';

import EventItem from './EventItem';
import useTimelineStore from './store';
import TodayMarker from './today-marker';

const today = moment();

function Row({reservations = [], room_pkid = 0}) {
  const {open} = useAlertDialogStore();
  const {days, setGrabbing} = useTimelineStore();
  const [{isOver, canDrop}, drop] = useDrop(
    () => ({
      accept: 'event',
      canDrop: ({item, duration, isLocked}) => {
        if (isLocked) return false;

        const newStart = moment(item.start_date).startOf('day');
        const newEnd = moment(item.end_date).startOf('day');

        const isOverlapping = reservations.some(reservation => {
          const start = moment(reservation.start_date).startOf('day');
          const end = moment(reservation.end_date).startOf('day');

          return newStart.isBefore(end) && newEnd.isAfter(start);
        });

        return !isOverlapping;
      },
      drop: ({item}) => {
        setGrabbing(false);
        open({
          title: 'Confirmar',
          description: '¿Estás seguro de que deseas mover esta reserva?',
          onContinue: async () => {
            await updateReservationRoom(item.pkid, room_pkid);
          },
        });
      },
      collect: monitor => ({
        isOver: !!monitor.isOver(),
        canDrop: !!monitor.canDrop(),
      }),
    }),
    [reservations],
  );

  return (
    <div
      ref={drop}
      data-is-over={isOver}
      className={`flex max-w-[7rem] overflow-visible data-[is-over=true]:bg-gray-200`}
    >
      {days.map((item, index) => {
        const day = item.day;
        const isToday = item.isToday;
        const isWeekend = [0, 6].includes(day.day());
        const bgColor = isToday
          ? 'bg-blue-100 '
          : isWeekend
            ? 'bg-gray-200'
            : '';

        const todayEvent = reservations.find(item => {
          return moment(item.start_date).isSame(day, 'day');
        });

        const duration = moment(todayEvent?.end_date).diff(
          moment(todayEvent?.start_date),
          'days',
        );

        return (
          <div
            key={index}
            data-is-over={isOver}
            data-can-drop={canDrop}
            className={`h-[4.5rem] relative data-[is-over=true]:bg-gray-200 bg-opacity-70 min-w-28 border-r border-r-gray-300 ${bgColor} data-[is-over=true]:data-[can-drop=false]:cursor-not-allowed data-[is-over=true]:data-[can-drop=false]:bg-red-200`}
          >
            {isToday && <TodayMarker />}
            {todayEvent && (
              <EventItem
                day={day}
                duration={duration + 1}
                title={'jksd'}
                item={todayEvent}
                isLocked={index % 2 == 0 ? true : false}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Row;
