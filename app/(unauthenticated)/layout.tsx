import React from 'react';

import {redirect} from 'next/navigation';

import {getServerSession} from '@/lib/server-only/auth/get-server-session';

export type AuthenticatedDashboardLayoutProps = {
  children: React.ReactNode;
};

async function Layout({children}: AuthenticatedDashboardLayoutProps) {
  const {user} = await getServerSession();

  if (user) {
    redirect('/ch/conversations');
  }
  return <>{children}</>;
}

export default Layout;
