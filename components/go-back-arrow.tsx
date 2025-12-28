'use client';

import React from 'react';

import {useRouter} from 'next/navigation';

import ArrowLeft from '@/assets/svg/arrow-left';

function GoBackArrow() {
  const router = useRouter();
  return (
    <ArrowLeft
      className="absolute left-6 top-6 cursor-pointer"
      onClick={router.back}
    />
  );
}

export default GoBackArrow;
