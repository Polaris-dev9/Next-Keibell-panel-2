import React from 'react';

import {PhonePad} from '@/components/(dashboard)/communication/voice/phone-pad';
// import MessageBubble from '@/components/message-bubble/message-buble';
// import {Toaster} from '@/components/primitives/toaster';
import {Sidebar} from '@/components/(dashboard)/layout/sidebar/sidebar';
// import {AlertDialog} from '@/components/alert-dialog';
import GeneralSheet from '@/components/sheets/sheet';

// import {PhonePad} from '@/components/communication/voice/phone-pad';
import LayoutClient from './layout.client';

export type AuthenticatedDashboardLayoutProps = {
  children: React.ReactNode;
};

async function AuthenticatedDashboardLayout({
  children,
}: AuthenticatedDashboardLayoutProps) {
  return (
    <>
      <div className="flex w-full max-w-full">
        <Sidebar />
        <div className="ml-16 min-w-0 h-full max-h-full overflow-hidden bg-gray-100">
          <LayoutClient>{children}</LayoutClient>
        </div>
      </div>
      <PhonePad />
      <GeneralSheet />
      {/* 
      <AlertDialog />
      <MessageBubble />
      <Toaster />
       */}
    </>
  );
}

export default AuthenticatedDashboardLayout;
