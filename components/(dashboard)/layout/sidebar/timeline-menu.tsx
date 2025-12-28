import React from 'react';

import {usePathname} from 'next/navigation';

import BarChart2 from '@/assets/svg/bar-chart-2';
import ReservationIcon from '@/assets/svg/reservation-icon';
import TimelineIcon from '@/assets/svg/timeline';
import UserIcon from '@/assets/svg/user';

import SidebarIcon from './sidebar-icon';

const TIMELINE_MENU = [
  {
    Icon: TimelineIcon,
    name: 'Timeline',
    path: '/re/timeline',
  },
  {
    Icon: ReservationIcon,
    name: 'Reservas',
    path: '/re/bookings',
  },
  {
    Icon: UserIcon,
    name: 'Usuarios',
    path: '/re/guests',
  },
  {
    Icon: BarChart2,
    name: 'Estadísticas',
    path: '/re/statistics',
  },
];
interface TimelineMenuProps {
  expanded: boolean;
}
const TimelineMenu: React.FC<TimelineMenuProps> = ({expanded}) => {
  const path = usePathname();

  return (
    <div
      className={`flex flex-col gap-5 ${expanded ? 'items-start' : 'items-center'}`}
    >
      {TIMELINE_MENU.map(item => {
        const isActive = path === item?.path;
        return (
          <SidebarIcon
            key={item?.name}
            {...item}
            isActive={isActive}
            expanded={expanded}
          />
        );
      })}
    </div>
  );
};

export default TimelineMenu;
