import React from 'react';

import Filter2 from '@/assets/svg/filter-2';
import Plus from '@/assets/svg/plus';
import Search from '@/assets/svg/search';
import {Input} from '@/components/primitives/input';

type LayoutProps = {
  children: React.ReactNode;
};

function layout({children}: LayoutProps) {
  return (
    <div className="h-full">
      <div className="mt-6 px-4 sm:px-6 lg:px-8">
        <div className="bg-white flex rounded-2xl p-4 justify-between items-center overflow-hidden">
          <h4 className="h4">Timeline</h4>
          <div className="flex items-center gap-4">
            <Input
              placeholder="Buscar"
              className="w-60"
              lefticon={<Search />}
              righticon={<Filter2 className="cursor-pointer" />}
            />
            <div className="bg-black text-white justify-center items-center p-1 rounded-full cursor-pointer">
              <Plus className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}

export default layout;
