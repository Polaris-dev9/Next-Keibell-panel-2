import React, {Suspense} from 'react';

import Timeline from '@/components/(dashboard)/reservation/dragable-timeline/timeline';
import TimelineFilterHeader from '@/components/(dashboard)/reservation/timeline/timeline-filter';
import connectMongo, {Properties, Reservations} from '@/lib/mongo';

type SearchParams = Promise<Record<string, string | string[]>>;

const normalizeCustomer = (customer: any, isMain: boolean) => {
  const name =
    customer?.displayName ||
    [customer?.firstName, customer?.lastName].filter(Boolean).join(' ').trim() ||
    'Sin nombre';

  return {
    customer_is_main: isMain,
    customer: {
      id: customer?._id?.toString?.() ?? '',
      profile: {name},
    },
  };
};

const buildTimelineData = (reservations: any[]) => {
  const propertyMap = new Map<
    string,
    {id: string; name: string; rooms: Map<string, any>}
  >();

  reservations.forEach(reservation => {
    const propertyId = reservation.property_id;
    const roomId = reservation.room_id;

    if (!propertyMap.has(propertyId)) {
      propertyMap.set(propertyId, {
        id: propertyId,
        name: reservation.property_name,
        rooms: new Map<string, any>(),
      });
    }

    const property = propertyMap.get(propertyId)!;

    if (!property.rooms.has(roomId)) {
      property.rooms.set(roomId, {
        id: roomId,
        room_pkid: roomId,
        name: reservation.room_name,
        type: reservation.roomType ?? '',
        reservations: [],
      });
    }

    property.rooms.get(roomId)!.reservations.push(reservation);
  });

  return Array.from(propertyMap.values()).map(property => ({
    id: property.id,
    name: property.name,
    rooms: Array.from(property.rooms.values()),
  }));
};

async function TimelinePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  await connectMongo();

  const resolvedSearchParams = await searchParams;
  const reservationStart = Array.isArray(resolvedSearchParams?.reservation_start_date)
    ? resolvedSearchParams.reservation_start_date[0]
    : resolvedSearchParams?.reservation_start_date;
  const reservationEnd = Array.isArray(resolvedSearchParams?.reservation_end_date)
    ? resolvedSearchParams.reservation_end_date[0]
    : resolvedSearchParams?.reservation_end_date;

  // Default window: today -7d to today +21d (29 days total)
  const now = Math.floor(Date.now() / 1000);
  const defaultStart = now - 7 * 24 * 60 * 60;
  const defaultEnd = now + 21 * 24 * 60 * 60;

  const startTs = reservationStart
    ? Math.floor(new Date(reservationStart).getTime() / 1000)
    : defaultStart;
  const endTs = reservationEnd
    ? Math.floor(new Date(reservationEnd).getTime() / 1000)
    : defaultEnd;

  const propertiesList = await Properties.find({}).select('name').lean();

  const reservations = await Reservations.find({
    startDate: {$lte: endTs},
    endDate: {$gte: startTs},
  })
    .populate('property', 'name')
    .populate('room', 'name type')
    .populate('_owner')
    .populate('customers')
    .lean();

  const mappedReservations =
    reservations?.map(r => {
      const propertyId = r.property?._id?.toString?.() ?? 'unknown-property';
      const roomId =
        r.room?._id?.toString?.() ?? `room-missing-${propertyId}`;

      const ownerCustomer = r._owner ? normalizeCustomer(r._owner, true) : null;
      const extraCustomers =
        r.customers
          ?.map((customer: any) => normalizeCustomer(customer, false))
          ?.filter(Boolean) ?? [];

      const reservationCustomers = [
        ...(ownerCustomer ? [ownerCustomer] : []),
        ...extraCustomers.filter(
          (customer: any) =>
            !ownerCustomer ||
            customer.customer.id !== ownerCustomer.customer.id,
        ),
      ];

      return {
        pkid: r._id?.toString?.() ?? '',
        id: r._id?.toString?.() ?? '',
        room_id: roomId,
        room_name: r.room?.name ?? 'Unknown room',
        property_id: propertyId,
        property_name: r.property?.name ?? 'Unknown property',
        start_date: (r.startDate ?? 0) * 1000,
        end_date: (r.endDate ?? 0) * 1000,
        reservation_customers: reservationCustomers,
        agency: r.company ?? 'OTA',
        number: r.number ?? 0,
        roomType: (r.room as any)?.type ?? '',
      };
    }) ?? [];

  // Ensure we only pass plain JSON-friendly objects to client components
  const plainTimelineData = JSON.parse(
    JSON.stringify(buildTimelineData(mappedReservations)),
  );
  const plainProperties = JSON.parse(
    JSON.stringify(
      (propertiesList as Array<{_id?: any; name?: string}>).map(property => ({
        id: property?._id?.toString?.() ?? '',
        name: property?.name ?? '',
      })),
    ),
  );

  return (
    <>
      <div className="mx-8">
        <Suspense fallback={<TimelineFilterHeader propertiesList={[]} />}>
          <TimelineFilterHeader propertiesList={plainProperties} />
          <Timeline data={plainTimelineData} />
        </Suspense>
      </div>
    </>
  );
}

export default TimelinePage;
