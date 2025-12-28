import {NextResponse} from 'next/server';

import {auth} from 'firebase-admin';

import connectMongo, {Customers, Reservations} from '@/lib/mongo';
import {authenticatedMiddleware} from '@/lib/server-only/middleware/authenticated';

export const POST = authenticatedMiddleware(async (request, route, user) => {
  // get reservation id from params
  const {id} = await route.params;
  await connectMongo();
  const reservation = await Reservations.findById(id);
  if (!reservation) {
    return NextResponse.json(
      {success: false, message: 'Reservation not found'},
      {status: 404},
    );
  } else {
    const isOwner =
      reservation._owner.toString() === user.customClaims?.customerId;
    const isCustomer = reservation.customers.some(
      (customer: any) => customer.toString() === user.customClaims?.customerId,
    );
    if (isOwner || isCustomer) {
      return NextResponse.json({success: true, reservation}, {status: 200});
    } else {
      reservation.customers.push(user.customClaims?.customerId);
      await reservation.save();
      return NextResponse.json({success: true, reservation}, {status: 200});
    }
  }
});
