'use server';

import {initFirebaseApp} from '@/lib/firebase-auth/firebase-admin-config';
import {
  DEFAULT_SESSION,
  ServerSession,
  handleCustomerAuth,
  handleEmployeeAuth,
} from '@/lib/server-only/utils/firebase-auth.utils';
import {isCustomerTenant} from '@/lib/server-only/utils/headers.utils';

initFirebaseApp();

export async function getServerSession(): Promise<ServerSession> {
  try {
    const isCustomer = await isCustomerTenant();
    const authHandler = isCustomer ? handleCustomerAuth : handleEmployeeAuth;
    return await authHandler();
  } catch (error) {
    console.error(
      'Auth error:',
      error instanceof Error ? error.message : error,
    );
    return DEFAULT_SESSION;
  }
}
