'use server';

import {headers} from 'next/headers';

import {customerTenant} from '@/utils/firebase-tenant-ids.utils';

export const getTenantFromHeader = async (): Promise<string | null> => {
  const headersList = await headers();
  return headersList.get('x-tenant') || null;
};

export const isCustomerTenant = async (): Promise<boolean> => {
  const tenant = await getTenantFromHeader();
  return tenant === customerTenant;
};

export const extractBearerToken = async (): Promise<string | null> => {
  const headersList = await headers();
  return headersList.get('authorization')?.split(' ')[1] || null;
};
