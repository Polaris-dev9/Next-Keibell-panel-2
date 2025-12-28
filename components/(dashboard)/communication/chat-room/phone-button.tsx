'use client';

import React from 'react';

import Phone from '@/assets/svg/phone';
import {useVoiceStore} from '@/lib/client-only/stores/voice';

function PhoneButton() {
  const {setIsPadOpen} = useVoiceStore();
  return <Phone onClick={() => setIsPadOpen(true)} className="w-6 h-6 " />;
}

export default PhoneButton;
