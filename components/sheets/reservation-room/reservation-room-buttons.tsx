import React from 'react';

import {DoorOpenIcon, EyeIcon, KeyIcon, MoreVerticalIcon} from 'lucide-react';

import Bell2 from '@/assets/svg/bell-2';
import ClockIcon from '@/assets/svg/clock';
import CreditCard from '@/assets/svg/credit-card';
import IdCardIcon from '@/assets/svg/id-card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/primitives/tooltip';
import {useToast} from '@/lib/client-only/hooks/use-toast';
import {useAlertDialogStore} from '@/lib/client-only/stores/alert-dialog';

const LeftButtons = [
  {
    icon: <IdCardIcon className={'h-6 w-6'} />,
    label: 'Ver reserva',
    id: 'reservations',
  },
  {
    icon: <Bell2 className={'h-6 w-6'} />,
    label: 'Ver peticiones que haya hecho el huésped a través de la app',
    id: 'requests',
  },
  {
    icon: <CreditCard className={'h-6 w-6'} />,
    label: 'Recibos, facturación y pago',
    id: 'billing',
  },
  {
    icon: <EyeIcon className={'h-6 w-6'} />,
    label: 'Anotaciones por parte de los recepcionistas',
    id: 'notes',
  },
  {
    icon: <ClockIcon className={'h-6 w-6'} />,
    label: 'Histórico de modificaciones',
    id: 'history',
  },
];
const RightButtons = [
  {
    icon: <KeyIcon className={'h-6 w-6'} />,
    label: 'Generar llave',
    id: 'generateKey',
  },
  {
    icon: <DoorOpenIcon className={'h-6 w-6'} />,
    label: 'Abrir puerta',
    id: 'openDoor',
  },
  {
    icon: <MoreVerticalIcon className={'h-6 w-6'} />,
    label: 'Más opciones',
    id: 'moreOptions',
  },
];
export default function ReservationRoomButtons() {
  const {toast} = useToast();
  const openAlertDialog = useAlertDialogStore(state => state.open);
  const onClickMap: Record<string, () => void> = {
    reservations: () => {},
    requests: () => {},
    billing: () => {},
    notes: () => {},
    history: () => {},
    generateKey: () => {
      openAlertDialog({
        title: '¿Quieres generar una llave para esta habitación?',
        description:
          'Vas a generar una llave para esta habitación, ¿estás seguro?',
        onContinue: async () => {
          try {
            //  const res = await openDoor(reservation.room.locker_id);
            await new Promise(resolve => setTimeout(resolve, 6000));
            toast({
              title: 'Llave generada',
              description: 'La llave se ha generado correctamente',
            });
          } catch (error) {
            toast({
              title: 'Error',
              description: 'No se ha podido generar la llave',
              variant: 'destructive',
            });
          }
        },
      });
    },
    openDoor: () => {
      openAlertDialog({
        title: '¿Quieres abrir la puerta de esta habitación?',
        description:
          'Recuerda confirmar antes de abrir la puerta que los huéspedes se alojan en esta habitación',
        onContinue: async () => {
          await new Promise(resolve => setTimeout(resolve, 6000));
          toast({
            title: 'Puerta abierta',
            description: 'La puerta se ha abierto correctamente',
          });
        },
      });
    },
    moreOptions: () => {},
  };
  const _onTooltipOpenChange = (open: boolean) => {
    if (!open) {
      document.body.style.pointerEvents = '';
    }
  };
  return (
    <div className="flex justify-between">
      <div className="flex gap-2">
        {LeftButtons.map(button => (
          <Tooltip onOpenChange={_onTooltipOpenChange}>
            <TooltipTrigger>
              <div className="text-primary-dark p-2 rounded-full border-primary-dark border cursor-pointer">
                {button.icon}
              </div>
            </TooltipTrigger>
            <TooltipContent>{button.label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
      <div className="flex gap-2">
        {RightButtons.map(button => (
          <Tooltip onOpenChange={_onTooltipOpenChange}>
            <TooltipTrigger>
              <div
                onClick={() => onClickMap[button.id]()}
                className="text-primary-dark p-2 rounded-full border-primary-dark border cursor-pointer"
              >
                {button.icon}
              </div>
            </TooltipTrigger>
            <TooltipContent>{button.label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </div>
  );
}
