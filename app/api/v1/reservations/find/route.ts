import {NextRequest, NextResponse} from 'next/server';

import connectMongo, {APIFeatures, Customers, Reservations} from '@/lib/mongo';

export const GET = async (req: NextRequest) => {
  const {searchParams} = new URL(req.url);
  const query = Object.fromEntries(searchParams);
  const search = query.search || ''; //display name
  const endDate = query.endDate || '';
  await connectMongo();

  try {
    const customers = await Customers.find({
      displayName: {$regex: search, $options: 'i'},
    });

    const customerIds = customers.map(customer => customer._id);

    const dateQuery: any = {};
    if (endDate) {
      dateQuery.endDate = {$lte: parseInt(endDate)};
    }

    const reservations = await Reservations.find({
      $or: [{_owner: {$in: customerIds}}, {customers: {$in: customerIds}}],
      ...dateQuery,
    })
      .populate('customers')
      .populate('property')
      .populate('room')
      .sort({endDate: -1});

    return NextResponse.json(reservations);
  } catch (error) {
    return NextResponse.json(
      {error: 'Error al buscar reservaciones'},
      {status: 500},
    );
  }
};
