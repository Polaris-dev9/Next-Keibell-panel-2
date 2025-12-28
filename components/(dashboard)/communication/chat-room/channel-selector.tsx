import React, {useState} from 'react';

import Image from 'next/image';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '@/components/primitives/select';
import {
  CommunicationChannelType,
  communicationChannels,
} from '@/constants/channels';

function ChannelSelector({
  value,
  onSelect,
  availableChannels,
}: {
  value: CommunicationChannelType;
  onSelect: (channel: CommunicationChannelType) => void;
  availableChannels: CommunicationChannelType[];
}) {
  const [selectedItem, setSelectedItem] = useState(
    communicationChannels.find(channel => channel.id === value) ||
      communicationChannels[0],
  );

  return (
    <Select
      value={selectedItem.id}
      onValueChange={value => {
        const channel = communicationChannels.find(
          channel => channel.id === value,
        );
        if (channel) {
          setSelectedItem(channel);
          onSelect?.(channel.id);
        }
      }}
    >
      <SelectTrigger showRightIcon={false} className="border-none">
        <Image
          src={selectedItem.image}
          alt={selectedItem.name}
          width={24}
          height={24}
        />
      </SelectTrigger>
      <SelectContent className="text-lg">
        {communicationChannels.map((channel, index) => {
          const isLast = index === communicationChannels.length - 1;
          return (
            <SelectItem
              key={channel.id}
              disabled={!availableChannels.includes(channel.id)}
              showTick={false}
              value={channel.id}
              className={`flex  gap-2 px-3 py-2 ${
                isLast ? '' : 'border-b border-gray-200'
              }`}
            >
              <div className="flex gap-2">
                <Image
                  src={channel.image}
                  alt={channel.name}
                  width={24}
                  height={24}
                />
                {channel.name}
              </div>
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}

export default ChannelSelector;
