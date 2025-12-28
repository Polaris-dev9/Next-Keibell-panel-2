'use client';

import React from 'react';

import {Sheet, SheetContent} from '@/components/primitives/sheet';

import DetailSheet from '../timeline-sheet';

function UserSheet({
  open,
  onOpenChange,
  data,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: any;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent withOverlay={false} className="p-0 min-w-[500px]">
        <DetailSheet data={data} />
      </SheetContent>
    </Sheet>
  );
}

export default UserSheet;
