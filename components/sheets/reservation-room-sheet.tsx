'use client';

import React, {useState} from 'react';

import {DoorOpenIcon, EyeIcon, LogInIcon, UserCheckIcon} from 'lucide-react';

import MessageCircleIcon from '@/assets/svg/message-circle';
import UserIcon from '@/assets/svg/user';
import {Badge} from '@/components/primitives/badge';
import {ScrollArea} from '@/components/primitives/scroll-area';
import {Separator} from '@/components/primitives/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/primitives/tooltip';
import useCommonStore from '@/lib/client-only/stores/common';

import ReservationRoomButtons from './reservation-room/reservation-room-buttons';
import UserSheet from './reservation-room/user-sheet';

function ReservationRoomSheet() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const {closeSheet, sheetData} = useCommonStore();
  const {mainCustomer, reservation} = sheetData;

  const isOngoing =
    new Date(reservation.start_date) <= new Date() &&
    new Date() < new Date(reservation.end_date);
  const isEnded = new Date(reservation.end_date) < new Date();

  return (
    <ScrollArea className={'h-full'}>
      <TooltipProvider>
        <div
          className={
            'space-y-3 bg-white shadow-text-md rounded-b-text-md pt-8 px-6 pb-4 shadow-sm shadow-black/10'
          }
        >
          <div>
            <h4 className={'h4'}>{mainCustomer.customer.profile.name}</h4>
            <p className={'text-lg text-gray-500 font-regular'}>
              {mainCustomer.customer.title}
            </p>
          </div>
          <Separator className={'bg-gray-300'} />
          <ReservationRoomButtons />
        </div>
        <div className=" m-6 flex space-x-2">
          {isOngoing || isEnded ? (
            <Badge variant="info" className=" uppercase">
              {isOngoing ? 'En curso' : 'Finalizada'}
            </Badge>
          ) : null}

          <Badge
            variant={
              reservation.checkin_status === 'AVAILABLE' ? 'warning' : 'outline'
            }
            className=" uppercase"
          >
            {reservation.checkin_status === 'AVAILABLE'
              ? 'Checkin incompleto'
              : 'Checkin completo'}
          </Badge>
          {isEnded && (
            <Badge variant="success" className="uppercase">
              Check-out completado
            </Badge>
          )}
        </div>

        <div className="m-6 space-y-6">
          <Separator className={'bg-gray-300'} />
          <div className="flex flex-col sm:flex-row items-stretch w-full gap-4">
            <div className="flex gap-2 items-start ">
              <LogInIcon className="mr-2 h-5 w-5" />
              <div className="space-y-4">
                <div>
                  <p className="text-lg font-semibold text-primary-dark">
                    {new Date(reservation.start_date).toLocaleDateString(
                      'es-ES',
                      {day: '2-digit', month: 'long'},
                    )}
                  </p>
                  <p className="text-sm font-thin text-gray-600">15:00 h</p>
                </div>
                <div>
                  <p className="text-md text-primary-dark">
                    {reservation.company}
                  </p>
                  <p className="text-sm font-thin text-gray-600">
                    {reservation.number} -{' '}
                    {new Date(reservation.created_at).toLocaleDateString(
                      'es-ES',
                    )}
                  </p>
                </div>
              </div>
            </div>

            <Separator
              orientation="horizontal"
              className="bg-gray-700 flex-1 mt-3"
            />

            <div className="flex gap-2 items-start">
              <LogInIcon className="mr-2 h-5 w-5" />
              <div className="space-y-4">
                <div>
                  <p className="text-lg font-semibold text-primary-dark">
                    {new Date(reservation.end_date).toLocaleDateString(
                      'es-ES',
                      {
                        day: '2-digit',
                        month: 'long',
                      },
                    )}
                  </p>
                  <p className="text-sm font-thin text-gray-600">11:00 h</p>
                </div>
                <div>
                  <p className="text-md text-primary-dark">Reserva</p>
                  <p className="text-sm font-thin text-gray-600">
                    {reservation.number}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Separator className={'bg-gray-300'} />
          <div>
            <div className="flex justify-between items-top align-top ">
              <div className="flex gap-2 items-top">
                <DoorOpenIcon className="mr-2 h-5 w-5 text-gray-500" />
                <div>
                  <h3 className=" text-lg font-semibold text-primary-dark">
                    {reservation.room.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {reservation.property.name}
                  </p>
                </div>
              </div>
              <div className="mt-2 flex items-top align-top">
                <UserIcon className="mr-2 h-5 w-5 text-gray-500" />
                <h3 className=" text-lg font-semibold text-primary-dark">
                  {reservation.person_counts.Adults} personas
                </h3>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              {reservation.reservation_customers.map(customer => (
                <div
                  key={customer.id}
                  className="flex justify-between p-4 cursor-pointer"
                  onClick={() => {
                    setSelectedCustomer(customer);
                    setIsSheetOpen(true);
                  }}
                >
                  <div className="flex">
                    <UserCheckIcon className="mr-2 h-5 w-5 text-secondary-teal" />
                    <div>
                      <p className="text-md text-primary-dark underline">
                        {customer.customer.profile.name}
                      </p>
                      <p className="text-sm font-thin text-gray-600">
                        {customer.customer_is_main
                          ? 'Adulto - Titular'
                          : 'Adulto'}
                      </p>
                    </div>
                  </div>
                  <Tooltip>
                    <TooltipTrigger>
                      <div className="text-primary-dark p-2 rounded-full border-primary-dark border">
                        <MessageCircleIcon className="h-5 w-5 text-primary-dark" />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>Enviar mensaje</TooltipContent>
                  </Tooltip>
                </div>
              ))}
            </div>
          </div>
          <Separator className={'bg-gray-300'} />
          <div>
            <div className="flex gap-2 items-top">
              <EyeIcon className="mr-2 h-5 w-5 text-gray-500" />
              <div>
                <p className="text-lg font-bold">Observaciones</p>
              </div>
            </div>
            <p className="ml-7 mt-4 text-md text-primary-dark">
              {reservation.notes
                ? reservation.notes
                : 'No hay observaciones para esta reserva.'}
            </p>
          </div>
        </div>
      </TooltipProvider>
      <UserSheet
        open={isSheetOpen}
        onOpenChange={setIsSheetOpen}
        data={selectedCustomer}
      />
    </ScrollArea>
  );
}

export default ReservationRoomSheet;
