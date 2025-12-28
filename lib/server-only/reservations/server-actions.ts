'use server';

import {updateReservationRoom as updateRoom} from './reservations.service';

export async function updateReservationRoom(
  reservationId: string,
  roomId: string,
) {
  try {
    const updatedReservation = await updateRoom(reservationId, roomId);
    return {success: true, data: updatedReservation};
  } catch (error) {
    console.error('Error updating reservation room:', error);
    return {success: false, error: 'Failed to update reservation room'};
  }
}
