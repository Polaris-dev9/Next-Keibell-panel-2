'use client';

import React, {useEffect, useState} from 'react';

import {usePathname, useRouter, useSearchParams} from 'next/navigation';

import {CheckIcon} from 'lucide-react';
import queryString from 'query-string';

import Calendar from '@/assets/svg/calendar';
import Filter2 from '@/assets/svg/filter-2';
import HomeIcon from '@/assets/svg/home';
import {Button} from '@/components/primitives/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/primitives/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/primitives/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/primitives/select';
import {Skeleton} from '@/components/primitives/skeleton';
import useCommonStore from '@/lib/client-only/stores/common';
import {IProperty as Property} from '@/lib/mongo';
import {cn} from '@/lib/utils';

function GuestsTableFilter({propertiesList}: {propertiesList: Property[]}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const {openSheet} = useCommonStore();

  const [selectedProperties, setSelectedProperties] = useState<string[]>([]);

  const query = queryString.parse(searchParams.toString());

  useEffect(() => {
    const propertyParams = searchParams.get('property');
    if (propertyParams) {
      const propertyIds = propertyParams.split(',');
      setSelectedProperties(propertyIds);
    } else {
      setSelectedProperties([]);
    }
  }, [searchParams]);

  const addPropertyFilter = (properties: number[]) => {
    router.replace(
      `${pathname}?${queryString.stringify(
        {...query, property: properties.join(',')},
        {arrayFormat: 'comma', skipEmptyString: true},
      )}`,
    );
  };

  return (
    <div className="bg-white flex mt-4 rounded-2xl px-4 py-2 justify-between items-center">
      <div className="flex gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={'outline'}
              className="w-[200px] h-[40px] flex gap-3 items-center justify-start"
            >
              <HomeIcon className="w-5 h-5" />
              Propiedades
            </Button>
          </PopoverTrigger>
          <PopoverContent className="z-[9999]">
            <Command>
              <CommandInput placeholder="Buscar propiedad" />
              <CommandList>
                <CommandEmpty>No se encontraron resultados.</CommandEmpty>
                <CommandGroup className="max-h-[300px] overflow-y-visible">
                  {propertiesList.map(property => {
                    const isSelected = selectedProperties.includes(property.id);
                    return (
                      <CommandItem
                        key={property.id}
                        onSelect={() => {
                          let newSelectedProperties;
                          if (isSelected) {
                            newSelectedProperties = selectedProperties.filter(
                              id => id !== property.id,
                            );
                          } else {
                            newSelectedProperties = [
                              ...selectedProperties,
                              property.id,
                            ];
                          }
                          setSelectedProperties(newSelectedProperties);
                          addPropertyFilter(newSelectedProperties);
                        }}
                        className="cursor-pointer"
                      >
                        <div
                          className={cn(
                            'border-primary mr-2 flex h-4 w-4 items-center justify-center rounded-sm border',
                            isSelected
                              ? 'bg-primary text-primary-foreground'
                              : 'opacity-50 [&_svg]:invisible',
                          )}
                        >
                          <CheckIcon className={cn('h-4 w-4')} />
                        </div>
                        <span>{property.name}</span>
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              </CommandList>
              {selectedProperties.length > 0 ? (
                <>
                  <CommandSeparator />
                  <CommandGroup>
                    <CommandItem
                      onSelect={() => {
                        addPropertyFilter([]);
                      }}
                      className="justify-center text-center"
                      asChild
                    >
                      <Button className="w-full h-full cursor-pointer">
                        Quitar filtros
                      </Button>
                    </CommandItem>
                  </CommandGroup>
                </>
              ) : null}
            </Command>
          </PopoverContent>
        </Popover>
        <Select>
          <SelectTrigger className="w-[200px]">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5" />
              <SelectValue placeholder="Semana" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="light">Fecha</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center ">
        <Filter2
          onClick={() => {
            openSheet({
              variant: 'timeline_filters',
              data: {},
            });
          }}
          className={'text-primary-dark cursor-pointer w-10 h-10 p-2'}
        />
      </div>
    </div>
  );
}

export default GuestsTableFilter;

export const GuestsTableFilterSkeleton = () => {
  return (
    <div className="bg-white flex mt-4 rounded-2xl px-4 py-2 justify-between items-center">
      <div className="flex gap-2">
        <Select>
          <SelectTrigger className="w-[200px]">
            <div className="flex items-center gap-3">
              <HomeIcon className="w-5 h-5" />
              <SelectValue placeholder="Propiedad" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="light">Propiedad</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-[200px]">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5" />
              <SelectValue placeholder="Semana" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="light">Fecha</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center ">
        <Skeleton className="w-10 h-10" />
      </div>
    </div>
  );
};
