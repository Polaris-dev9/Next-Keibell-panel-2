'use client';

import React, {useEffect} from 'react';

import {usePathname} from 'next/navigation';

import {X} from 'lucide-react';

import KeibellLogo from '@/assets/svg/keibell-logo';
import KeibellLogoHorizontal from '@/assets/svg/keibell-logo-horizontal';
import MenuIcon from '@/assets/svg/menu';
import {cn} from '@/lib/utils';

import ComunicationHubMenu from './communication-hub-menu';
import FooterMenu from './footer-menu';
import SidebarSelector from './sidebar-selector';
import TimelineMenu from './timeline-menu';

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Sidebar({className}: SidebarProps) {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const path = usePathname();
  const menuType = path.split('/')[1];

  const closeSidebar = () => {
    setIsExpanded(false);
  };
  const openSidebar = () => {
    setIsExpanded(true);
  };
  useEffect(() => {
    setIsExpanded(false);
  }, [path]);

  return (
    <>
      <div
        className={cn(
          `fixed bg-white transition-width ${isExpanded ? 'w-72' : 'w-16'} duration-300 z-50 max-h-[100vh] pb-12  shadow-md`,
          className,
        )}
      >
        <div
          className={`h-[100vh]  py-4  flex flex-col justify-between ${isExpanded ? 'px-6' : 'px-3'}`}
        >
          <div>
            <div
              className={`flex  mb-10 ${isExpanded ? 'items-center justify-between' : 'flex-col  items-center space-y-4'}`}
            >
              {isExpanded ? (
                <KeibellLogoHorizontal className="h-8 w-[5.75rem]" />
              ) : (
                <KeibellLogo />
              )}
              {isExpanded ? (
                <X
                  className="text-gray-700 cursor-pointer"
                  onClick={closeSidebar}
                />
              ) : (
                <MenuIcon
                  className="w-6 h-6 text-gray-700 cursor-pointer"
                  onClick={openSidebar}
                />
              )}
            </div>
            <SidebarSelector value={menuType} expanded={isExpanded} />
            {menuType === 'ch' ? (
              <ComunicationHubMenu expanded={isExpanded} />
            ) : (
              <TimelineMenu expanded={isExpanded} />
            )}
          </div>
          <FooterMenu
            expanded={isExpanded}
            sidebarToggle={() => {
              setIsExpanded(!isExpanded);
            }}
          />
        </div>
      </div>

      {/* <div
        onClick={closeSidebar}
        className={`absolute  bg-black z-40 opacity-20  ${isExpanded ? 'flex w-full h-full' : 'w-0'}`}
      /> */}
    </>
  );
}
