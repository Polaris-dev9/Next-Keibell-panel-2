import {NextRequest, NextResponse} from 'next/server';

import mongoose from 'mongoose';

import connectMongo, {
  Customers,
  Properties,
  Reservations,
  Rooms,
} from '@/lib/mongo';
import {processCustomer} from '@/lib/server-only/services/mews/customers/customers.utils';

await connectMongo();
export const GET = async (req: NextRequest) => {
  // const property = await Properties.findById('6745fec9a9d24b5e0bcf78d7');
  // const rooms = await Rooms.find({property: '6745fec9a9d24b5e0bcf78d7'});
  // const keibellCustomers = await Customers.find({});
  // // let results = [];
  // // for (const property of properties) {
  // //   try {
  // //     const res = await property.getMewsReservations();
  // //     results.push(res);
  // //   } catch (error) {
  // //     console.log(error);
  // //   }
  // // }
  // try {
  //   const mewsReservations = await property.getMewsReservations();
  //   const {reservations, customers, resources} = mewsReservations;

  //   // await Customers.insertMany(
  //   //   customers.map(c => ({
  //   //     ...c,
  //   //     mewsId: c.id,
  //   //   })),
  //   // );
  //   await Reservations.insertMany(
  //     reservations.map(el => ({
  //       ...el,
  //       property: '6745fec9a9d24b5e0bcf78d7',
  //       room: rooms.find(room => room.mewsId === el.resourceId)?._id,
  //       _owner: keibellCustomers.find(c => c.mewsId === el.accountId)?._id,
  //     })),
  //   );

  //   return NextResponse.json({
  //     reservations,
  //   });
  // } catch (error) {
  //   console.log(error);
  // } finally {
  // }
  return NextResponse.json({message: 'Hello World'});
};
