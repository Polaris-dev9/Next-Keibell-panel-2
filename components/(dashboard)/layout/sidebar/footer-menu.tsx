import {useRouter} from 'next/navigation';

import Activity from '@/assets/svg/activity';
import BellIcon from '@/assets/svg/bell';
import HelpCircle from '@/assets/svg/help-circle';
import SettingsIcon from '@/assets/svg/settings';
import SidebarClose from '@/assets/svg/sidebar-close';
import SidebarOpen from '@/assets/svg/sidebar-open';
import UserCircle from '@/assets/svg/user-circle';
import {Separator} from '@/components/primitives/separator';
import {signOut} from '@/lib/firebase-auth/actions';

import SidebarIcon from './sidebar-icon';

const FOOTER_MENU = [
  {
    Icon: BellIcon,
    name: 'Notificaciones',
  },
  {
    Icon: Activity,
    name: 'Actividad',
  },
  {
    Icon: SettingsIcon,
    name: 'Configuración',
  },
  {
    Icon: HelpCircle,
    name: 'Ayuda',
  },
];
interface FooterMenuProps {
  expanded: boolean;
  sidebarToggle?: () => void;
}
const FooterMenu: React.FC<FooterMenuProps> = ({expanded, sidebarToggle}) => {
  const router = useRouter();
  return (
    <div className="w-full">
      <div className="mb-3">
        <Separator className="w-full bg-gray-500" />
      </div>
      <div
        className={`flex flex-col gap-5 ${expanded ? 'items-start' : 'items-center'}`}
      >
        {FOOTER_MENU.map(item => {
          return (
            <SidebarIcon
              key={item.name}
              {...item}
              isActive={false}
              expanded={expanded}
            />
          );
        })}
        <div
          onClick={async () => {
            await signOut();
            router.replace('/');
          }}
          className={`flex cursor-pointer gap-2 items-center text-gray-700`}
        >
          <div className="flex flex-col items-center">
            <UserCircle className={`cursor-pointer`} />
          </div>
          {expanded && <span className={`text-sm `}>{'Perfil'}</span>}
        </div>

        {expanded ? (
          <SidebarClose
            onClick={sidebarToggle}
            className="w-6 h-6 text-gray-700 cursor-pointer"
          />
        ) : (
          <SidebarOpen
            onClick={sidebarToggle}
            className="w-6 h-6 text-gray-700 cursor-pointer"
          />
        )}
      </div>
    </div>
  );
};
export default FooterMenu;
