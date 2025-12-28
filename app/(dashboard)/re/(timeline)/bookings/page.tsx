import React, {Suspense} from 'react';

import TimelineFilterHeader from '@/components/(dashboard)/reservation/timeline/timeline-filter';
import TimelineTableFilter from '@/components/(dashboard)/reservation/timeline/timeline-table-filter';
import {
  bookingsColumns,
  bookingsColumnsSkeleton,
} from '@/components/table/columns/bookings-columns';
import TableWithSections from '@/components/table/table-with-sections';
import connectMongo, {Properties, Reservations} from '@/lib/mongo';
import {APIFeatures} from '@/lib/mongo';
import {mapReservations} from '@/lib/server-only/reservations/reservations.mapper';

async function BookingsPage({searchParams}: any) {
  await connectMongo();

  const propertiesList = await Properties.find({});

  const {limit, page, property} = await searchParams;

  const pageNumber = Number(page || 0) + 1;
  const features = new APIFeatures(
    Reservations.find()
      .populate('room', 'name')
      .populate('property', 'name')
      .populate('_owner'),
    {
      limit: String(limit),
      page: String(pageNumber),
      property: property,
      sort: '-startDate',
    },
  )
    .filter()
    .sort()
    .limitFields()
    .paginate();

  const reservations = await features.query.lean();

  const data: any[] = mapReservations(reservations as any);

  const total = await Reservations.countDocuments({});

  return (
    <>
      <div className="mx-8">
        <Suspense
          fallback={<TimelineFilterHeader propertiesList={[]} />}
          key={JSON.stringify({limit, page})}
        >
          <TimelineTableFilter
            propertiesList={JSON.parse(JSON.stringify(propertiesList))}
          />
        </Suspense>
      </div>

      <Suspense
        fallback={
          <div className="my-4 mx-8 overflow-hidden bg-white rounded-lg py-2">
            <TableWithSections
              columns={bookingsColumnsSkeleton}
              data={[]}
              loading={true}
            />
          </div>
        }
        key={JSON.stringify({limit, page})}
      >
        <div className="my-4 mx-8 overflow-hidden bg-white rounded-lg py-2">
          <TableWithSections
            columns={bookingsColumns}
            data={JSON.parse(JSON.stringify(data))}
            totalCount={total}
            loading={false}
          />
        </div>
      </Suspense>
    </>
  );
}

export default BookingsPage;
