import {auth} from 'firebase-admin';

import {
  customerTenant,
  employeeTenant,
} from '@/utils/firebase-tenant-ids.utils';

export const parseUser = (user: auth.UserRecord | null) => {
  if (!user) return null;
  const userJson = user;
  return {
    isCustomer: userJson.tenantId === customerTenant,
    isEmployee: userJson.tenantId === employeeTenant,
    firebaseUID: userJson.uid,
    customClaims: userJson.customClaims,
  };
};
