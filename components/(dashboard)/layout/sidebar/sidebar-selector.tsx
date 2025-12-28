import React from 'react';

import {useRouter} from 'next/navigation';

import CommunicationHubProject from '@/assets/svg/communication-hub-project';
import ReservationText from '@/assets/svg/reservation-text';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/primitives/select';

interface SidebarSelectorProps {
  expanded?: boolean;
  value?: string;
}
type TypeIcon = {
  [key: string]: React.FC<React.SVGProps<SVGSVGElement>>;
};

const TypeIconComponent: TypeIcon = {
  ch: CommunicationHubProject,
  re: ReservationText,
};
const SidebarSelector: React.FC<SidebarSelectorProps> = ({
  expanded = false,
  value = 'ch',
}) => {
  const router = useRouter();
  const Icon = TypeIconComponent?.[value];
  return (
    <>
      <Select
        defaultValue={value}
        onValueChange={v => {
          router.replace('/' + v);
        }}
      >
        <SelectTrigger
          showRightIcon={expanded}
          className="p-2 rounded-lg border-primary-dark border mb-5"
        >
          <div className="flex items-center gap-3">
            {expanded ? <SelectValue /> : <Icon />}
          </div>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={'ch'}>
            <div className="flex items-center gap-3">
              <CommunicationHubProject />
              Communication Hub
            </div>
          </SelectItem>
          <SelectItem value={'re'}>
            <div className="flex items-center gap-3">
              <ReservationText />
              Reservas
            </div>
          </SelectItem>
        </SelectContent>
      </Select>
    </>
  );
};

export default SidebarSelector;
