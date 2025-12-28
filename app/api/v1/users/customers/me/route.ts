import {NextResponse} from 'next/server';

import {auth} from 'firebase-admin';

import {initFirebaseApp} from '@/lib/firebase-auth/firebase-admin-config';
import connectMongo, {Customers} from '@/lib/mongo';
import {authenticatedMiddleware} from '@/lib/server-only/middleware/authenticated';
import {customerTenant} from '@/utils/firebase-tenant-ids.utils';

initFirebaseApp();

const customerAuth = auth().tenantManager().authForTenant(customerTenant);

export const GET = authenticatedMiddleware(async (request, route, user) => {
  await connectMongo();
  const customerId = user.customClaims?.customerId;
  if (customerId) {
    const customer = await Customers.findById(customerId);
    return NextResponse.json({success: true, user: customer}, {status: 200});
  } else {
    let newCustomer;
    //find if customer exists by email
    const existingCustomer = await Customers.findOne({email: user.email});
    if (existingCustomer) {
      newCustomer = existingCustomer;
      existingCustomer.uid = user.uid;
      await existingCustomer.save();
      return NextResponse.json(
        {success: true, user: existingCustomer},
        {status: 200},
      );
    } else {
      newCustomer = await Customers.create({
        avatar: user.photoURL,
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
      });
    }

    await customerAuth.setCustomUserClaims(user.uid, {
      customerId: newCustomer.id,
    });
    return NextResponse.json({success: true, user: newCustomer}, {status: 200});
  }
});

export const PUT = authenticatedMiddleware(async (request, route, user) => {
  const body = await request.json();
  const customerId = user.customClaims?.customerId;
  if (customerId) {
    const customer = await Customers.findByIdAndUpdate(
      customerId,
      {
        ...body,
        displayName: `${body.firstName} ${body.lastName}`,
      },
      {
        new: true,
      },
    );
    return NextResponse.json({success: true, user: customer}, {status: 200});
  } else {
    return NextResponse.json(
      {success: false, message: 'No customer found'},
      {status: 404},
    );
  }
});
