'use client';

import React from 'react';

import {Sheet, SheetContent, SheetTitle} from '@/components/primitives/sheet';
import {useAlertDialogStore} from '@/lib/client-only/stores/alert-dialog';
import useCommonStore from '@/lib/client-only/stores/common';

import ReservationRoomSheet from './reservation-room-sheet';
import TimelineFilters from './timeline-filters-sheet';
import DetailSheet from './timeline-sheet';

const SHEETVARIANTS = {
  detail_sheet: DetailSheet,
  timeline_filters: TimelineFilters,
  reservationRoom: ReservationRoomSheet,
  default: React.Fragment,
};

const witdths = {
  detail_sheet: 'min-w-[450px]',
  reservationRoom: 'min-w-[500px]',
  timeline_filters: '',
  default: '',
};
function GeneralSheet() {
  const {isSheetOpen, closeSheet, sheetVariant = 'default'} = useCommonStore();
  const isAlertDialogOpen = useAlertDialogStore(state => state.isOpen);
  const Component = SHEETVARIANTS[sheetVariant as keyof typeof SHEETVARIANTS];
  return (
    <Sheet
      open={isSheetOpen}
      onOpenChange={open => {
        if (!open && !isAlertDialogOpen) {
          closeSheet();
        }
      }}
    >
      <SheetContent
        className={`p-0 ${witdths[sheetVariant as keyof typeof witdths]}`}
      >
        <SheetTitle className="sr-only"></SheetTitle>
        <Component />
      </SheetContent>
    </Sheet>
  );
}

export default GeneralSheet;
