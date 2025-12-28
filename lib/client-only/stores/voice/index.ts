import {Call, Device} from '@twilio/voice-sdk';
import {create} from 'zustand';

import {getTwilioToken} from '@/lib/server-only/voice/server-actions';

interface VoiceState {
  isPadOpen: boolean;
  phoneNumber: string;
  callIsActive: boolean;
  callDuration: number;
  setPhoneNumber: (number: string) => void;
  callNumber: (number: string) => void;
  startupDevice: (token: string) => void;
  device: Device | null;
  callToNumber: (number: string) => Promise<Call | undefined>;
  setIsPadOpen: (isOpen: boolean) => void;
  callRef: Call | null;
  hangUp: () => void;
}

export const useVoiceStore = create<VoiceState>((set, get) => ({
  callIsActive: false,
  callDuration: 0,
  phoneNumber: '',
  setPhoneNumber: number => set({phoneNumber: number}),
  callNumber: number => {
    set({phoneNumber: number});
  },
  startupDevice: (token: string) => {
    const device = new Device(token);
    set({device});
    return device as Device;
  },
  callToNumber: async (number: string) => {
    // if device has ongoing call, dont call again
    const callIsActive = get().callIsActive;
    if (callIsActive) {
      set({isPadOpen: true});
      return;
    }
    const token = await getTwilioToken();
    const device = new Device(token);
    set({device});

    const _call = await device.connect({
      params: {To: number},
    });
    set({callRef: _call, callIsActive: true, phoneNumber: number});
    _call.on('disconnect', () => {
      set({callRef: null, callIsActive: false, callDuration: 0});
    });
    return _call as Call;
  },
  callRef: null,
  hangUp: () => {
    const callRef = get().callRef;
    if (callRef) {
      callRef.disconnect();
    }
    const device = get().device;
    if (device) {
      device.disconnectAll();
    }
    set({callRef: null, callIsActive: false, callDuration: 0});
  },
  device: null,
  isPadOpen: false,
  setIsPadOpen: isOpen => set({isPadOpen: isOpen}),
}));
