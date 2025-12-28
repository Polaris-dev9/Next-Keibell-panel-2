import React from 'react';

import Image from 'next/image';

import ClockIcon from 'components/icons/Clock.icon';
import CreditCardIcon from 'components/icons/CreditCard.icon';
import Edit2Icon from 'components/icons/Edit2.icon';
import IdCardIcon from 'components/icons/IdCard.icon';
import MessageCircleIcon from 'components/icons/MessageCircle.icon';
import UserIcon from 'components/icons/User.icon';
import {Separator} from 'components/primitives/separator';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from 'components/primitives/sheet';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from 'components/primitives/tooltip';

const R_ACTION_ITEMS = [
  {
    id: 1,
    icon: <UserIcon className={'h-6 w-6'} />,
    tooltip: 'Tooltip',
  },
  {
    id: 2,
    icon: <IdCardIcon className={'h-6 w-6'} />,
    tooltip: 'Tooltip',
  },
  {
    id: 3,
    icon: <CreditCardIcon className={'h-6 w-6'} />,
    tooltip: 'Tooltip',
  },
  {
    id: 4,
    icon: <ClockIcon className={'h-6 w-6'} />,
    tooltip: 'Tooltip',
  },
];
const L_ACTION_ITEMS = [
  {
    id: 1,
    icon: <MessageCircleIcon className={'h-6 w-6'} />,
    tooltip: 'Tooltip',
  },
  {
    id: 2,
    icon: <Edit2Icon className={'h-6 w-6'} />,
    tooltip: 'Tooltip',
  },
];
function DetailSheet() {
  return (
    <Sheet open={true}>
      <SheetContent className={'p-0'}>
        <SheetHeader
          className={'space-y-3 bg-white shadow-md rounded-b-md pt-8 px-6 pb-4'}
        >
          <div>
            <SheetTitle className={'h4'}>Nottestad</SheetTitle>
            <SheetDescription className={'lg'}>Thomas</SheetDescription>
          </div>
          <Separator className={'bg-gray-300'} />
          <div className="flex justify-between">
            <TooltipProvider>
              <div className="flex gap-2">
                {R_ACTION_ITEMS.map(item => {
                  return (
                    <Tooltip key={item.id}>
                      <TooltipTrigger asChild>
                        <div className="text-primary-dark p-2 rounded-full border-primary-dark border">
                          {item.icon}
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{item.tooltip}</p>
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </div>
              <div className="flex gap-2">
                {L_ACTION_ITEMS.map(item => {
                  return (
                    <Tooltip key={item.id}>
                      <TooltipTrigger asChild>
                        <div className="text-primary-dark p-2 rounded-full border-primary-dark border">
                          {item.icon}
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{item.tooltip}</p>
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </div>
            </TooltipProvider>
          </div>
        </SheetHeader>
        <div className="p-6 space-y-4">
          <div className="flex gap-2 items-center">
            <UserIcon className={'h-5 w-5 text-gray-500'} />
            <p className="lg bold">Datos personales</p>
          </div>
          <div className="ml-7">
            <p className="md text-primary-dark">Thomas</p>
            <p className="sm text-gray-600">Nombre</p>
          </div>
          <div className="ml-7">
            <p className="md text-primary-dark">Nottestad</p>
            <p className="sm text-gray-600">Apellido</p>
          </div>
          <div className=" flex ">
            <div className="ml-7 w-[45%]">
              <p className="md text-primary-dark">Masculino</p>
              <p className="sm text-gray-600">Género</p>
            </div>
            <div>
              <p className="md text-primary-dark">17 julio 1986</p>
              <p className="sm text-gray-600">Fecha de nacimiento</p>
            </div>
          </div>
          <div className=" flex ">
            <div className="flex gap-2 w-[53%] ">
              <Image
                alt={'flag'}
                width={20}
                height={20}
                src={require('@/assets/images/spain-flag.png')}
              />
              <div>
                <p className="md text-primary-dark">España</p>
                <p className="sm text-gray-600">Nacionalidad</p>
              </div>
            </div>
            <div>
              <p className="md text-primary-dark">Español</p>
              <p className="sm text-gray-600">Idioma</p>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default DetailSheet;
