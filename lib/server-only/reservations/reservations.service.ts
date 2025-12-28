import connectMongo, {Reservations} from '@/lib/mongo';
import {APIFeatures} from '@/lib/mongo';

export const getReservations = async (searchParams = {}) => {
  await connectMongo();
  const features = new APIFeatures(Reservations.find({}), searchParams);
  const reservations = await features.query;
  return reservations;
};

export const updateReservationRoom = async (
  reservationId: string,
  roomId: string,
) => {
  await connectMongo();

  const updatedReservation = await Reservations.findByIdAndUpdate(
    reservationId,
    {
      room: roomId,
    },
    {new: true},
  );

  if (!updatedReservation) {
    throw new Error('Reservation not found');
  }

  return updatedReservation;
};
