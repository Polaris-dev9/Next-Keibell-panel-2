import {mewsApiClient} from '../mews-api-client.service';
import {mapMewsReservation} from './reservations.mapper';
import {
  MewsReservationsRequestBody,
  MewsReservationsResponse,
  ReservationResponse,
} from './reservations.type';

export const getAllReservationsService = async (
  body: MewsReservationsRequestBody,
) => {
  const response = await mewsApiClient.post<MewsReservationsResponse>(
    `/reservations/getAll/2023-06-06`,
    body,
  );
  return {
    Reservations: response.data.Reservations.map(mapMewsReservation),
    Cursor: response.data.Cursor,
  };
};
