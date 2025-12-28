'use client';

import {useEffect, useState} from 'react';

import {PhoneIcon, UserIcon, XIcon} from 'lucide-react';

import {Button} from '@/components/primitives/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/primitives/dialog';
import {Input} from '@/components/primitives/input';
import {useVoiceStore} from '@/lib/client-only/stores/voice';

// Simulación de una lista de contactos
const contacts = [
  {name: 'Juan Pérez', number: '123456789'},
  {name: 'María García', number: '987654321'},
  {name: 'Carlos López', number: '456789123'},
];

export function PhonePadClient() {
  const {
    startupDevice,
    callToNumber,
    isPadOpen,
    setIsPadOpen,
    hangUp,
    callIsActive,
    phoneNumber,
    setPhoneNumber,
  } = useVoiceStore();

  const [callDuration, setCallDuration] = useState(0);
  const [currentContact, setCurrentContact] = useState<{
    name: string;
    number: string;
  } | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (callIsActive) {
      interval = setInterval(() => {
        setCallDuration(prevDuration => prevDuration + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(interval);
  }, [callIsActive]);

  const handleNumberClick = (num: string) => {
    if (!callIsActive) {
      setPhoneNumber(phoneNumber + num);
    }
  };

  const handleDelete = () => {
    if (!callIsActive) {
      setPhoneNumber(phoneNumber.slice(0, -1));
    }
  };

  const findContact = (number: string) => {
    return contacts.find(contact => contact.number === number) || null;
  };

  const handleCall = () => {
    if (callIsActive) {
      _hangUp();
    } else if (phoneNumber) {
      const contact = findContact(phoneNumber);
      setCurrentContact(contact || {name: '', number: phoneNumber});

      call();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const buttons = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '+', '0', '#'];

  const _hangUp = async () => {
    hangUp();
  };
  const call = async () => {
    await callToNumber(phoneNumber);
  };
  return (
    <Dialog open={isPadOpen} onOpenChange={setIsPadOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Teclado telefónico</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center space-y-4">
          {callIsActive ? (
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <UserIcon className="h-6 w-6" />
                <span className="text-xl font-semibold">
                  {currentContact?.name ||
                    currentContact?.number ||
                    phoneNumber}
                </span>
              </div>
              <div className="text-2xl font-bold">
                {formatTime(callDuration)}
              </div>
            </div>
          ) : (
            <Input
              value={phoneNumber}
              className="text-center text-2xl focus:ring-0 focus:ring-offset-0 focus:outline-none"
              placeholder="Número de teléfono"
              onChange={e => {
                //admitir solo numeros o + al principio
                if (e.target.value.startsWith('+')) {
                  setPhoneNumber(e.target.value);
                } else if (/^[0-9]+$/.test(e.target.value)) {
                  setPhoneNumber(e.target.value);
                }
              }}
            />
          )}
          <div className="grid grid-cols-3 gap-4">
            {buttons.map((btn, index) => (
              <Button
                key={btn}
                variant="outline"
                onClick={() => handleNumberClick(btn)}
                className={`h-12 w-12 text-lg ${index === 10 ? 'col-start-2' : ''}`}
                disabled={callIsActive}
              >
                {btn}
              </Button>
            ))}
            <Button
              variant="outline"
              onClick={handleDelete}
              className="h-12 w-12 col-start-3"
              disabled={callIsActive}
            >
              <XIcon className="h-6 w-6" />
            </Button>
          </div>
          <div className="flex justify-center">
            <Button
              onClick={handleCall}
              className={`h-12 w-12 rounded-full ${
                callIsActive
                  ? 'bg-red-500 hover:bg-red-600'
                  : 'bg-green-500 hover:bg-green-600'
              }`}
            >
              <PhoneIcon className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
