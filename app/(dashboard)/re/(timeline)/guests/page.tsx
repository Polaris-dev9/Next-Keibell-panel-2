import React, {Suspense} from 'react';

import GuestsTableFilter from '@/components/(dashboard)/reservation/timeline/guests-table-filter';
import TimelineFilterHeader from '@/components/(dashboard)/reservation/timeline/timeline-filter';
import {
  guestsColumns,
  guestsColumnsSkeleton,
} from '@/components/table/columns/guests-columns';
import {LoadingTable} from '@/components/table/loading-table-page';
import TableWithSections from '@/components/table/table-with-sections';
import connectMongo, {Properties, Reservations} from '@/lib/mongo';
import {APIFeatures} from '@/lib/mongo';
import {mapReservations} from '@/lib/server-only/reservations/reservations.mapper';

async function GuestsPage({searchParams}: {searchParams: any}) {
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
        <Suspense fallback={<TimelineFilterHeader propertiesList={[]} />}>
          <GuestsTableFilter
            propertiesList={JSON.parse(JSON.stringify(propertiesList))}
          />
        </Suspense>
      </div>
      <Suspense
        fallback={
          <div className="my-4 mx-8 overflow-hidden bg-white rounded-lg py-2">
            <LoadingTable columns={guestsColumnsSkeleton} />
          </div>
        }
      >
        <div className="my-4 mx-8 overflow-hidden bg-white rounded-lg py-2">
          <TableWithSections
            columns={guestsColumns}
            data={JSON.parse(JSON.stringify(data))}
            totalCount={total}
            loading={false}
          />
        </div>
      </Suspense>
    </>
  );
}

export default GuestsPage;
