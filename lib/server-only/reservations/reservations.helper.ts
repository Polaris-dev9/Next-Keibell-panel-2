interface TimelineRoom {
  id: string;
  name: string;
  type: string;
  reservations: TimelineReservation[];
}

interface TimelineProperty {
  id: string;
  name: string;
  rooms: TimelineRoom[];
}

interface TimelineReservation {
  id: string;
  startDate: number; // timestamp
  endDate: number; // timestamp
  status: string;
  number: number;
  company: string;
  property: {
    id: string;
    name: string;
  };
  rooms: {
    id: string;
    name: string;
    type: string;
  }[];
  personCounts: any;
  _owner: any;
  customers: any;
  options: any;
}

export function groupReservationsForTimeline(
  reservations: any[],
): TimelineProperty[] {
  const result: TimelineProperty[] = [];

  reservations.forEach(reservation => {
    const {property, rooms} = reservation;

    // Find or create property group
    let propertyGroup = result.find(p => p.id === property.id);
    if (!propertyGroup) {
      propertyGroup = {
        id: property.id,
        name: property.name,
        rooms: [],
      };
      result.push(propertyGroup);
    }

    // Handle each room in the reservation
    rooms.forEach((room: {id: string; name: string; type: string}) => {
      // Find or create room group
      let roomGroup = propertyGroup.rooms.find(r => r.id === room.id);
      if (!roomGroup) {
        roomGroup = {
          id: room.id,
          name: room.name,
          type: room.type,
          reservations: [],
        };
        propertyGroup.rooms.push(roomGroup);
      }

      // Add reservation to room
      roomGroup.reservations.push({
        id: reservation.id,
        startDate: reservation.startDate,
        endDate: reservation.endDate,
        number: reservation.number,
        company: reservation.company,
        status: reservation.status,
        property: {
          id: property.id,
          name: property.name,
        },
        rooms: rooms,
        personCounts: reservation.personCounts,
        _owner: reservation._owner,
        customers: reservation.customers,
        options: reservation.options,
      });
    });
  });

  return result;
}
