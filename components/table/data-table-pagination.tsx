import {useEffect, useState} from 'react';

import {usePathname, useRouter, useSearchParams} from 'next/navigation';

import {Table as TableType} from '@tanstack/react-table';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import queryString from 'query-string';

import {Button} from '@/components/primitives/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/primitives/select';
import {Skeleton} from '@/components/primitives/skeleton';

interface DataTablePaginationProps<TData> {
  table: TableType<TData>;
  totalCount?: number;
  loading?: boolean;
}

export function DataTablePagination<TData>({
  table,
  totalCount = 0,
  loading = false,
}: DataTablePaginationProps<TData>) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathName = usePathname();
  const parsed = queryString.parse(searchParams.toString());
  const limit = parsed?.limit || 20;
  const page = parsed?.page || undefined;

  const [isLoading, setIsLoading] = useState(true);
  const [totalCountState, setTotalCountState] = useState(totalCount);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading && totalCount > 0) {
      setTotalCountState(totalCount);
    } else {
      setIsLoading(false);
    }
  }, [isLoading]);

  const changeLimit = (value: string) => {
    router.push(
      `${pathName}?${queryString.stringify({
        ...parsed,
        limit: value || undefined,
        page: undefined,
      })}`,
    );
  };
  const changePage = (value: string | null) => {
    const newParams = {
      ...parsed,
      page: value === null ? '0' : value,
      limit: parsed.limit || '20',
    };

    router.push(`${pathName}?${queryString.stringify(newParams)}`, {
      scroll: false,
    });
  };
  const currentPage = Number(page || 0);
  const currentLimit = Number(limit || 20);
  const from = currentPage * currentLimit + 1;
  const to = Math.min((currentPage + 1) * currentLimit, totalCountState);

  const isFirstPage = currentPage <= 0;
  const isLastPage =
    currentPage >= Math.ceil(totalCountState / currentLimit) - 1;

  return (
    <div className="flex items-center w-full justify-between px-8 py-2 font-normal">
      <div className="flex items-center w-full justify-between space-x-6 lg:space-x-8">
        <div className="flex items-center w-full space-x-2">
          {isLoading ? (
            <>
              <Skeleton className="h-2 w-24" />
              <Skeleton className="h-6 w-[65px]" />
            </>
          ) : (
            <>
              <p className="text-sm ">Filas por página</p>
              <Select
                value={`${parsed?.limit || 20}`}
                onValueChange={changeLimit}
              >
                <SelectTrigger className="h-8 w-[70px]">
                  <SelectValue placeholder={parsed?.limit} />
                </SelectTrigger>
                <SelectContent side="top">
                  {[10, 20, 30, 40, 50].map(pageSize => (
                    <SelectItem
                      key={pageSize}
                      value={`${pageSize}`}
                      onChange={() => {
                        changeLimit(pageSize.toString());
                      }}
                    >
                      {pageSize}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </>
          )}
        </div>
        <div className="flex w-[150px] items-center justify-center text-sm ">
          {isLoading ? (
            <Skeleton className="h-6 w-24" />
          ) : (
            <>
              {from}-{to} de {totalCountState}
            </>
          )}
        </div>
        <div className="flex items-center space-x-2">
          {isLoading ? (
            <>
              <Skeleton className="h-6 w-8" />
              <Skeleton className="h-6 w-8" />
            </>
          ) : (
            <>
              <Button
                variant="outline"
                className="hidden h-8 w-8 p-0 lg:flex"
                onClick={() => {
                  changePage(null);
                }}
                disabled={isLoading || isFirstPage}
              >
                <span className="sr-only">Ir a la primera página</span>
                <ChevronsLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="h-8 w-8 p-0"
                onClick={() => {
                  if (!isFirstPage) {
                    changePage(String(currentPage - 1));
                  }
                }}
                disabled={isLoading || isFirstPage}
              >
                <span className="sr-only">Ir a la anterior</span>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="h-8 w-8 p-0"
                onClick={() => {
                  if (!isLastPage) {
                    changePage(String(currentPage + 1));
                  }
                }}
                disabled={isLoading || isLastPage}
              >
                <span className="sr-only">Ir a la siguiente</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="hidden h-8 w-8 p-0 lg:flex"
                onClick={() => {
                  changePage(
                    String(Math.ceil(totalCountState / currentLimit) - 1),
                  );
                }}
                disabled={isLoading || isLastPage}
              >
                <span className="sr-only">Ir a la última página</span>
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
