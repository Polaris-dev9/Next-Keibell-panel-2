export const mapReservations = (reservations: any[]) => {
  const data = reservations.map((reservation: any) => {
    return {
      id: reservation._id,
      isActive: reservation.isActive,
      startDate: reservation.startDate,
      endDate: reservation.endDate,
      personCounts: reservation.personCounts,
      propertyName: reservation?.property.name,
      propertyId: reservation?.property._id,
      roomName: reservation?.room?.name,
      roomId: reservation?.room?._id,
      company: reservation.company,
      number: reservation.number,
      status: reservation.status,
      channelNumber: reservation.channelNumber,
      ownerId: reservation?._owner.id,
      onboarded: reservation?._owner.onboarded,
      firstName: reservation?._owner.firstName,
      lastName: reservation?._owner.lastName,
      displayName: reservation?._owner.displayName,
    };
  });
  return data;
};
