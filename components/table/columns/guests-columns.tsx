'use client';

import {ColumnDef} from '@tanstack/react-table';

import Bell2 from '@/assets/svg/bell-2';
import Leaf from '@/assets/svg/leaf';
import Login from '@/assets/svg/log-in';
import MessageCircleIcon from '@/assets/svg/message-circle';
import {Skeleton} from '@/components/primitives/skeleton';

export const guestsColumns: ColumnDef<any>[] = [
  {
    accessorKey: 'checking',
    header: 'Reserva',
    cell: ({row}) => {
      return (
        <div>
          <div className="flex gap-2 items-center pl-4">
            <div className="h-2 w-2 rounded-full bg-warning" />
            <div className="text-sm font-bold">
              {`${row.original.firstName} ${row.original.lastName}`}
            </div>
          </div>
          <div className="text-xs text-gray-500 ml-8">
            {row.original.status}
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: 'number',
    header: 'Nº reserva',
    cell: ({row}) => (
      <div>
        <div className="text-sm font-regular">
          {row.original.channelNumber || `RES-${row.original.number}`}
        </div>
        <div className="text-xs text-gray-500">{row.original.company}</div>
      </div>
    ),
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
    accessorKey: 'endDate',
    header: 'Salida',
    cell: ({row}) => (
      <div className="space-y-1">
        <div className="text-sm font-regular">
          {new Date(row.original.endDate * 1000).toLocaleDateString('es-ES', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })}
        </div>
        <div className="text-xs text-gray-500 flex gap-1">
          <Login className="w-4 h-4" />
          <span>
            {row.original.actualEndDate
              ? new Date(row.original.actualEndDate * 1000).toLocaleTimeString(
                  'es-ES',
                  {
                    hour: '2-digit',
                    minute: '2-digit',
                  },
                ) + ' h'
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
        <div className="flex gap-2 justify-end mr-4">
          <Leaf className="w-4 h-4 cursor-pointer" />
          <Bell2 className="w-4 h-4 cursor-pointer" />
          <MessageCircleIcon className="w-4 h-4 cursor-pointer" />
        </div>
      );
    },
  },
];

export const guestsColumnsSkeleton: ColumnDef<any>[] = [
  {
    accessorKey: 'checking',
    header: 'Reserva',
    cell: ({row}) => (
      <div>
        <div className="flex gap-2 items-center pl-4">
          <div className="h-2 w-2 rounded-full bg-warning " />
          <Skeleton className="w-10 h-2" />
        </div>
        <Skeleton className="text-xs text-gray-500 ml-8" />
      </div>
    ),
  },
  {
    accessorKey: 'number',
    header: 'Nº reserva',
    cell: ({row}) => (
      <div>
        <Skeleton className="text-sm font-regular" />
        <Skeleton className="text-xs text-gray-500" />
      </div>
    ),
  },
  {
    accessorKey: 'startDate',
    header: 'Entrada',
    cell: ({row}) => (
      <div className="space-y-1">
        <Skeleton className="text-sm font-regular" />
        <div className="text-xs text-gray-500 flex gap-1">
          <Login className="w-4 h-4" /> <Skeleton className="w-10 h-2" />
        </div>
      </div>
    ),
  },
  {
    accessorKey: 'endDate',
    header: 'Salida',
    cell: ({row}) => (
      <div className="space-y-1">
        <Skeleton className="text-sm font-regular" />
        <div className="text-xs text-gray-500 flex gap-1">
          <Login className="w-4 h-4" /> <Skeleton className="w-10 h-2" />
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
        <div className="flex gap-2 justify-end  mr-4">
          <Leaf className="w-4 h-4 cursor-pointer" />
          <Bell2 className="w-4 h-4 cursor-pointer" />
          <MessageCircleIcon className="w-4 h-4 cursor-pointer" />
        </div>
      );
    },
  },
];
