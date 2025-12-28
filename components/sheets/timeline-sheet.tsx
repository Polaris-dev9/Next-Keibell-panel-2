import React from 'react';

import Image from 'next/image';

import AtSign from '@/assets/svg/at-sign';
import ClockIcon from '@/assets/svg/clock';
import CreditCard from '@/assets/svg/credit-card';
import Edit2 from '@/assets/svg/edit-2';
import FileText from '@/assets/svg/file-text';
import HomeIcon from '@/assets/svg/home';
import IdCardIcon from '@/assets/svg/id-card';
import MessageCircleIcon from '@/assets/svg/message-circle';
import UserIcon from '@/assets/svg/user';
import {ScrollArea} from '@/components/primitives/scroll-area';
import {Separator} from '@/components/primitives/separator';

const R_ACTION_ITEMS = [
  {
    id: 1,
    icon: <UserIcon className={'h-6 w-6'} />,
  },
  {
    id: 2,
    icon: <IdCardIcon className={'h-6 w-6'} />,
  },
  {
    id: 3,
    icon: <CreditCard className={'h-6 w-6'} />,
  },
  {
    id: 4,
    icon: <ClockIcon className={'h-6 w-6'} />,
  },
];
const L_ACTION_ITEMS = [
  {
    id: 1,
    icon: <MessageCircleIcon className={'h-6 w-6'} />,
  },
  {
    id: 2,
    icon: <Edit2 className={'h-6 w-6'} />,
  },
];
function DetailSheet({data}: {data: any}) {
  const customer = data?.customer ?? {};
  const profile = customer?.profile ?? {};

  return (
    <ScrollArea className={'h-full'}>
      <div
        className={
          'space-y-3 bg-white shadow-text-md rounded-b-text-md pt-8 px-6 pb-4'
        }
      >
        <div>
          <h4 className={'h4'}>{profile.name}</h4>
          <p className={'text-lg text-gray-500 font-regular'}></p>
        </div>
        <Separator className={'bg-gray-300'} />
        <div className="flex justify-between">
          <div className="flex gap-2">
            {R_ACTION_ITEMS.map(item => {
              return (
                <div className="text-primary-dark p-2 rounded-full border-primary-dark border">
                  {item.icon}
                </div>
              );
            })}
          </div>
          <div className="flex gap-2">
            {L_ACTION_ITEMS.map(item => {
              return (
                <div className="text-primary-dark p-2 rounded-full border-primary-dark border">
                  {item.icon}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="m-6 space-y-6">
        <div className="space-y-4">
          <div className="flex gap-2 items-center">
            <UserIcon className={'h-5 w-5 text-gray-500'} />
            <p className="text-lg font-bold">Datos personales</p>
          </div>
          <div className="ml-7">
            <p className="text-md text-primary-dark">
              {profile.name?.split(' ')[0] ?? 'No especificado'}
            </p>
            <p className="text-sm text-gray-600">Nombre</p>
          </div>
          <div className="ml-7">
            <p className="text-md text-primary-dark">
              {profile.name?.split(' ')[1] ?? 'No especificado'}
            </p>
            <p className="text-sm text-gray-600">Apellido</p>
          </div>
          <div className=" flex ">
            <div className="ml-7 w-[45%]">
              <p className="text-md text-primary-dark">
                {customer.gender || 'No especificado'}
              </p>
              <p className="text-sm text-gray-600">Género</p>
            </div>
            <div>
              <p className="text-md text-primary-dark">
                {customer.birth_date || 'No especificado'}
              </p>
              <p className="text-sm text-gray-600">Fecha de nacimiento</p>
            </div>
          </div>
          <div className=" flex ">
            <div className="flex gap-2 w-[53%] ">
              <Image
                alt={'flag'}
                width={20}
                height={20}
                className="w-5 h-5"
                src={require('@/assets/images/spain-flag.png')}
              />

              <div>
                <p className="text-md text-primary-dark">
                  {customer.nationality === 'ES'
                    ? 'España'
                    : (customer.nationality ?? 'No especificado')}
                </p>
                <p className="text-sm text-gray-600">Nacionalidad</p>
              </div>
            </div>
            <div>
              <p className="text-md text-primary-dark">
                {customer?.language_code?.split('-')[0] === 'es'
                  ? 'Español'
                  : (customer.language_code ?? 'No especificado')}
              </p>
              <p className="text-sm text-gray-600">Idioma</p>
            </div>
          </div>
        </div>
        <Separator className={'bg-gray-300'} />
        <div className="space-y-4">
          <div className="flex gap-2 items-center">
            <AtSign className={'h-5 w-5 text-gray-500'} />
            <p className="text-lg font-bold">Datos de contacto</p>
          </div>
          <div className=" flex ">
            <div className="flex gap-2 w-[53%] ">
              <Image
                alt={'flag'}
                width={20}
                height={20}
                className="w-5 h-5"
                src={require('@/assets/images/spain-flag.png')}
              />
              <div>
                <p className="text-md text-primary-dark">No especificado</p>
                <p className="text-sm text-gray-600">Teléfono fijo</p>
              </div>
            </div>
            <div>
              <p className="text-md text-primary-dark">{profile.phone}</p>
              <p className="text-sm text-gray-600">Teléfono móvil</p>
            </div>
          </div>
          <div className="ml-7">
            <p className="text-md text-primary-dark">{profile.email}</p>
            <p className="text-sm text-gray-600">Correo electrónico</p>
          </div>
        </div>
        <Separator className={'bg-gray-300'} />
        <div className="space-y-4">
          <div className="flex gap-2 items-center">
            <HomeIcon className={'h-5 w-5 text-gray-500'} />
            <p className="text-lg font-bold">Datos de residencia</p>
          </div>
          <div className="ml-7">
            <p className="text-md text-primary-dark">
              {customer.address?.Line1 ?? 'No especificado'}
            </p>
            <p className="text-sm text-gray-600">Dirección</p>
          </div>
          <div className="ml-7">
            <p className="text-md text-primary-dark">
              {customer.address?.Line2 ?? 'No especificado'}
            </p>
            <p className="text-sm text-gray-600">Piso / Puerta / Otro</p>
          </div>
          <div className="ml-7">
            <p className="text-md text-primary-dark">
              {customer.address?.City ?? 'No especificado'}
            </p>
            <p className="text-sm text-gray-600">Ciudad</p>
          </div>
          <div className="ml-7">
            <p className="text-md text-primary-dark">
              {customer.address?.CountryCode === 'ES'
                ? 'España'
                : (customer.address?.CountryCode ?? 'No especificado')}
            </p>
            <p className="text-sm text-gray-600">País</p>
          </div>
        </div>
        <Separator className={'bg-gray-300'} />
        <div className="space-y-4">
          <div className="flex gap-2 items-center">
            <FileText className={'h-5 w-5 text-gray-500'} />
            <p className="text-lg font-bold">Datos de identificación</p>
          </div>
          <div className="flex">
            <div className="ml-7 w-[45%]">
              <p className="text-md text-primary-dark">
                {customer.document_type || 'No especificado'}
              </p>
              <p className="text-sm text-gray-600">Tipo de documento</p>
            </div>
            <div>
              <p className="text-md text-primary-dark">
                {customer.document_number || 'No especificado'}
              </p>
              <p className="text-sm text-gray-600">Número de documento</p>
            </div>
          </div>
          <div className="flex">
            <div className="ml-7 w-[45%]">
              <p className="text-md text-primary-dark">
                {customer.address?.CountryCode === 'ES'
                  ? 'España'
                  : (customer.address?.CountryCode ?? 'No especificado')}
              </p>
              <p className="text-sm text-gray-600">Emitido en</p>
            </div>
            <div>
              <p className="text-md text-primary-dark">No especificado</p>
              <p className="text-sm text-gray-600">Número soporte</p>
            </div>
          </div>
        </div>
      </div>
    </ScrollArea>
  );
}

export default DetailSheet;
