import React from 'react';

import {usePathname} from 'next/navigation';

import BarChart2 from '@/assets/svg/bar-chart-2';
import Inbox from '@/assets/svg/inbox';
import MessageCircleIcon from '@/assets/svg/message-circle';
import MessageSquarePlus from '@/assets/svg/message-square-plus';
import SpeakerHand from '@/assets/svg/speaker-hand';
import Users from '@/assets/svg/users';

import SidebarIcon from './sidebar-icon';

const TIMELINE_MENU = [
  {
    Icon: MessageCircleIcon,
    name: 'Conversaciones',
    path: '/ch/conversations',
  },
  {
    Icon: MessageSquarePlus,
    name: 'Mensajes guardados',
    path: '/ch/bookings',
  },
  {
    Icon: SpeakerHand,
    name: 'Campañas',
    path: '/ch/campaigns',
  },
  {
    Icon: Inbox,
    name: 'Buzones',
    path: '/ch/inbox',
  },
  {
    Icon: Users,
    name: 'Operadores y equipos',
    path: '/ch/users',
  },
  {
    Icon: BarChart2,
    name: 'Insights',
    path: '/ch/insights',
  },
];
interface ComunicationHubMenuProps {
  expanded: boolean;
}
const ComunicationHubMenu: React.FC<ComunicationHubMenuProps> = ({
  expanded,
}) => {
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

export default ComunicationHubMenu;
