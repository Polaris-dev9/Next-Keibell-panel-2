'use client';

import {ColumnDef} from '@tanstack/react-table';

import Bell2 from '@/assets/svg/bell-2';
import Door from '@/assets/svg/door';
import Leaf from '@/assets/svg/leaf';
import Login from '@/assets/svg/log-in';
import MessageCircleIcon from '@/assets/svg/message-circle';
import Users from '@/assets/svg/users';
import {Skeleton} from '@/components/primitives/skeleton';

export const bookingsColumns: ColumnDef<any>[] = [
  {
    accessorKey: 'number',
    header: 'Nº reserva',
    cell: ({row}) => (
      <div>
        <div className="flex gap-2 items-center pl-4">
          <div className="h-2 w-2 rounded-full bg-secondary-teal " />
          <div className="text-sm font-regular">
            {row.original.channelNumber || `RES-${row.original.number}`}
          </div>
        </div>
        <div className="text-xs text-gray-500 ml-4 max-w-[45%] truncate">
          {row.original.company}
        </div>
      </div>
    ),
  },
  {
    accessorKey: 'checking',
    header: 'Reserva',
    cell: ({row}) => {
      return (
        <div className="space-y-1">
          <div className="text-sm font-bold ">
            {`${row.original.firstName} ${row.original.lastName}`}
          </div>
          <div className="flex gap-20">
            <div className="flex gap-2 text-xs text-gray-500 items-center">
              <Users className="w-4 h-4" />
              <span>
                {row.original.personCounts}{' '}
                {row.original.personCounts === 1 ? 'Persona' : 'Personas'}
                {row.original.childCount > 0 &&
                  ` (${row.original.childCount} niños)`}
              </span>
            </div>
            <div className="flex gap-2 text-xs text-gray-500">
              <Door className="w-4 h-4" />
              {row.original.roomName}
            </div>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: 'startDate',
    header: 'Entrada',
    cell: ({row}) => (
      <div className="space-y-1">
        <div className="text-sm font-regular">
          {new Date(row.original.startDate * 1000).toLocaleDateString('es-ES', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })}
        </div>
        <div className="text-xs text-gray-500 flex gap-1">
          <Login className="w-4 h-4" />
          <span>
            {row.original.actualStartDate
              ? new Date(
                  row.original.actualStartDate * 1000,
                ).toLocaleTimeString('es-ES', {
                  hour: '2-digit',
                  minute: '2-digit',
                }) + ' h'
              : '16:00 h'}
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'actions',
    accessorKey: 'actions',
    header: '',
    cell: () => {
      return (
        <div className="flex gap-2 justify-end  mr-4 ml-20">
          <Leaf className="w-4 h-4 cursor-pointer" />
          <Bell2 className="w-4 h-4 cursor-pointer" />
          <MessageCircleIcon className="w-4 h-4 cursor-pointer" />
        </div>
      );
    },
  },
];

export const bookingsColumnsSkeleton: ColumnDef<any>[] = [
  {
    accessorKey: 'number',
    header: 'Nº reserva',
    cell: ({row}) => (
      <div>
        <div className="flex gap-2 items-center pl-4">
          <div className="h-2 w-2 rounded-full bg-secondary-teal " />
          <Skeleton className="text-sm font-regular h-3.5 w-1/4" />
        </div>
        <Skeleton className="text-xs text-gray-500 ml-4 mt-1 h-3 w-1/2" />
      </div>
    ),
  },
  {
    accessorKey: 'checking',
    header: 'Reserva',
    cell: ({row}) => {
      return (
        <div className="space-y-1">
          <Skeleton className="text-sm font-bold w-1/2 h-4" />
          <div className="flex gap-20">
            <div className="flex gap-2 text-xs text-gray-500 items-center">
              <Users className="w-4 h-4" />
              <Skeleton className="w-24 h-3.5" />
            </div>
            <div className="flex gap-2 text-xs text-gray-500">
              <Door className="w-4 h-4" />
              <Skeleton className="w-24 h-3.5" />
            </div>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: 'startDate',
    header: 'Entrada',
    cell: ({row}) => (
      <div className="space-y-1">
        <Skeleton className="text-sm font-regular h-4 w-1/2" />
        <div className="text-xs text-gray-500 flex gap-1">
          <Login className="w-4 h-4" />
          <Skeleton className="w-20 h-3.5" />
        </div>
      </div>
    ),
  },
  {
    id: 'actions',
    accessorKey: 'actions',
    header: '',
    cell: () => {
      return (
        <div className="flex gap-2 justify-end  mr-4 ml-20">
          <Leaf className="w-4 h-4 cursor-pointer" />
          <Bell2 className="w-4 h-4 cursor-pointer" />
          <MessageCircleIcon className="w-4 h-4 cursor-pointer" />
        </div>
      );
    },
  },
];
