'use client';

import React, {useEffect, useState} from 'react';

import {usePathname, useRouter, useSearchParams} from 'next/navigation';

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import {VisibilityState} from '@tanstack/react-table';
import queryString from 'query-string';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/primitives/table';

import {Skeleton} from '../primitives/skeleton';
import {DataTablePagination} from './data-table-pagination';

interface TableWithSectionsProps {
  columns: ColumnDef<any>[];
  data: any[];
  loading?: boolean;
  searchPlaceholder?: string;
  columnLabels?: Record<string, string>;
  columnsVisibility?: VisibilityState;
  totalCount?: number;
}

function TableWithSections({
  columns,
  data,
  loading,
  totalCount,
}: TableWithSectionsProps) {
  const searchParams = useSearchParams();

  const parsed = queryString.parse(searchParams.toString());
  const page = parsed?.page || 0;
  const limit = parsed?.limit || 20;

  const tableData = React.useMemo(
    () =>
      loading
        ? Array(150).fill({
            loading: true,
          })
        : data,
    [loading, data],
  );
  const tableColumns = React.useMemo(
    () =>
      loading
        ? columns.map(column => ({
            ...column,
            //@ts-ignore
            cell: column?.hasLoadingComponent
              ? column.cell
              : () => <Skeleton className="h-2 w-1/2 bg-slate-300" />,
          }))
        : columns,
    [loading, columns],
  );

  const table = useReactTable({
    data: tableData,
    columns: tableColumns,
    state: {
      pagination: {
        pageIndex: 0,
        pageSize: Number(limit || 10),
      },
    },
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <div className="grid h-full max-h-full w-full grid-rows-[1fr,auto]">
      <Table className="w-full border-collapse">
        <TableHeader className="border-b border-b-gray-300 sticky top-0  border-0 bg-white ">
          {table.getHeaderGroups().map(headerGroup => (
            <TableRow key={headerGroup.id} className="">
              {headerGroup.headers.map((header, i) => (
                <TableHead
                  className="text-left first:pl-4 first:w-fit py-2 text-xs font-regular text-gray-500 h-auto px-0"
                  key={header.id}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row, index) => {
            const isSectionStart =
              index === 0 ||
              row.original.section !==
                table.getRowModel().rows[index - 1].original.section;
            return (
              <React.Fragment key={row.id}>
                {isSectionStart && (
                  <tr className=" border-none">
                    <td className="p-0" colSpan={columns.length}>
                      <div
                        className={`bg-info-100 py-1 font-bold ${index == 0 ? 'mt-2' : 'mt-4'}`}
                      >
                        <strong className="text-xs font-bold pl-4">
                          {row.original.section}
                        </strong>
                      </div>
                    </td>
                  </tr>
                )}
                <TableRow className="border-b border-b-gray-300 ">
                  {row.getVisibleCells().map(cell => (
                    <TableCell className="p-0 py-3" key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              </React.Fragment>
            );
          })}
        </TableBody>
      </Table>
      <div className="border-t border-t-gray-300 flex items-center">
        <DataTablePagination
          table={table}
          totalCount={totalCount}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default TableWithSections;
