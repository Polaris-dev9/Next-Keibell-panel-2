'use client';

import React from 'react';

import {ColumnDef, VisibilityState} from '@tanstack/react-table';

import {Skeleton} from '../primitives/skeleton';
import TableWithSections from './table-with-sections';

interface LoadingTablePageProps {
  columns: ColumnDef<any>[];
  columnLabels?: Record<string, string>;
  columnsVisibility?: VisibilityState;
  searchPlaceholder?: string;
}

export const LoadingTable: React.FC<LoadingTablePageProps> = async ({
  columns,
  columnLabels,
  columnsVisibility,
  searchPlaceholder = 'Buscar',
}) => {
  return (
    <TableWithSections
      columns={columns}
      columnLabels={columnLabels}
      data={[]}
      loading
    />
  );
};
