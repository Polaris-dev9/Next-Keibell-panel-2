import React from 'react';

import Link from 'next/link';

interface SidebarIconProps {
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
  name: string;
  isActive: boolean;
  expanded?: boolean;
  path?: string;
}

const SidebarIcon: React.FC<SidebarIconProps> = ({
  Icon,
  name,
  isActive,
  expanded = false,
  path = '',
}) => {
  return (
    <Link
      replace
      href={path}
      className={`flex cursor-pointer gap-2 items-center ${isActive ? 'text-primary-dark' : 'text-gray-700'}`}
    >
      <div className="flex flex-col items-center">
        <Icon className={`cursor-pointer`} />
        {isActive && (
          <div className="relative -bottom-1 w-1 h-1 bg-primary-dark rounded-full" />
        )}
      </div>
      {expanded && (
        <span className={`text-sm ${isActive ? 'font-bold' : ''}`}>{name}</span>
      )}
    </Link>
  );
};

export default SidebarIcon;
