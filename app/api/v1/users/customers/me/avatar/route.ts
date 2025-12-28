import {NextResponse} from 'next/server';

import {Customers} from '@/lib/mongo';
import {authenticatedMiddleware} from '@/lib/server-only/middleware/authenticated';

export const DELETE = authenticatedMiddleware(async (request, route, user) => {
  const customerId = user.customClaims?.customerId;
  if (customerId) {
    const customer = await Customers.findByIdAndUpdate(
      customerId,
      {
        avatar: '',
      },
      {
        new: true,
      },
    );
    if (customer) {
      return NextResponse.json(
        {success: true, message: 'ProfileAvatar deleted', user: customer},
        {status: 200},
      );
    }
  }
  return NextResponse.json(
    {success: false, message: 'Profile not found'},
    {status: 404},
  );
});
