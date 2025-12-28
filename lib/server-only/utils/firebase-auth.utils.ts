import {auth} from 'firebase-admin';

import {getSessionCookie} from '@/lib/server-only/auth/get-session-cookie';
import {extractBearerToken} from '@/lib/server-only/utils/headers.utils';
import {
  customerTenant,
  employeeTenant,
} from '@/utils/firebase-tenant-ids.utils';

export interface ServerSession {
  session: auth.DecodedIdToken | null;
  user: auth.UserRecord | null;
}

export const DEFAULT_SESSION: ServerSession = {
  session: null,
  user: null,
};
export const getCustomerAuthInstance = (): auth.TenantAwareAuth => {
  return auth().tenantManager().authForTenant(customerTenant);
};

export const getEmployeeAuthInstance = (): auth.TenantAwareAuth => {
  return auth().tenantManager().authForTenant(employeeTenant);
};

export const getCustomerByIdToken = async (
  idToken: string,
): Promise<ServerSession> => {
  const decodedToken = await getCustomerAuthInstance().verifyIdToken(idToken);
  const user = await getCustomerAuthInstance().getUser(decodedToken.uid);
  if (!user) return DEFAULT_SESSION;
  return {
    session: decodedToken,
    user,
  };
};

export const handleCustomerAuth = async (): Promise<ServerSession> => {
  const idToken = await extractBearerToken();
  if (!idToken) return DEFAULT_SESSION;
  return await getCustomerByIdToken(idToken);
};

export const handleEmployeeAuth = async (): Promise<ServerSession> => {
  const sessionCookie = await getSessionCookie();
  if (!sessionCookie || sessionCookie.trim() === '') {
    return DEFAULT_SESSION;
  }

  try {
    const decodedClaims = await getEmployeeAuthInstance().verifySessionCookie(
      sessionCookie,
      true,
    );
    const user = await getEmployeeAuthInstance().getUser(decodedClaims.uid);
    if (!user) return DEFAULT_SESSION;
    return {
      session: decodedClaims,
      user,
    };
  } catch (error) {
    // Session cookie is invalid or expired
    return DEFAULT_SESSION;
  }
};
