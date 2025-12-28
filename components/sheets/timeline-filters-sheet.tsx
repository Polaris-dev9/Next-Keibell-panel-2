'use client';

import React from 'react';

import {usePathname, useRouter, useSearchParams} from 'next/navigation';

import queryString from 'query-string';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/primitives/accordion';
import {Checkbox} from '@/components/primitives/checkbox';
import {Label} from '@/components/primitives/label';
import {ScrollArea} from '@/components/primitives/scroll-area';

function TimelineFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const checkedValues = searchParams.get('channels')?.split(',') || [];
  const query = queryString.parse(searchParams.toString());

  const addChannelFilter = (channels: string[]) => {
    router.replace(
      `${pathname}?${queryString.stringify(
        {...query, channels},
        {arrayFormat: 'comma', skipEmptyString: true},
      )}`,
    );
  };
  const checkItem = (channel: string) => {
    let newCheckedValues = [];
    if (checkedValues.includes(channel)) {
      newCheckedValues = checkedValues.filter(item => item !== channel);
    } else {
      newCheckedValues = [...checkedValues, channel];
    }

    addChannelFilter(newCheckedValues);
  };
  return (
    <ScrollArea className={'h-full'}>
      <div className="mt-7 p-4 space-y-6">
        <h4 className="h4 font-bold">Filtros</h4>
        <div>
          <Accordion
            type="multiple"
            defaultValue={['item-1', 'item-2', 'item-3']}
          >
            {/* <AccordionItem className={'border-none'} value="item-1">
              <AccordionTrigger className={'h7  text-primary-dark'}>
                Estado de la habitación
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Checkbox />
                    <Label className="text-lg font-regular">Disponible</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox />
                    <Label className="text-lg font-regular">Sucia</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox />
                    <Label className="text-lg font-regular">Mantenimiento</Label>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem> */}
            <AccordionItem className={'border-none'} value="item-2">
              <AccordionTrigger className={'h7 text-primary-dark'}>
                Canal de reserva
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={checkedValues.includes('DIRECT')}
                      onCheckedChange={() => checkItem('DIRECT')}
                    />
                    <Label className="text-lg font-regular">Directa</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={checkedValues.includes('EXPEDIA')}
                      onCheckedChange={() => checkItem('EXPEDIA')}
                    />
                    <Label className="text-lg font-regular">Expedia</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={checkedValues.includes('BOOKING')}
                      onCheckedChange={() => checkItem('BOOKING')}
                    />
                    <Label className="text-lg font-regular">Booking</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={checkedValues.includes('AIRBNB')}
                      onCheckedChange={() => checkItem('AIRBNB')}
                    />
                    <Label className="text-lg font-regular">Airbnb</Label>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
            {/* <AccordionItem className={'border-none'} value="item-3" >
              <AccordionTrigger className={'h7 text-primary-dark'}>
                Estado de la petición
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Checkbox />
                    <Label className="text-lg font-regular">Pendiente</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox />
                    <Label className="text-lg font-regular">Pasada</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox />
                    <Label className="text-lg font-regular">En ejecución</Label>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem> */}
          </Accordion>
        </div>
      </div>
    </ScrollArea>
  );
}

export default TimelineFilters;
