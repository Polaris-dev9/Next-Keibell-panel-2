import moment from 'moment';

import {
  MewsReservation,
  ReservationCompany,
  ReservationOrigin,
  ReservationResponse,
} from './reservations.type';

export const mapMewsReservation = (
  mewsReservation: MewsReservation,
): ReservationResponse => {
  return {
    mewsId: mewsReservation.Id,
    accountType: mewsReservation.AccountType,
    accountId: mewsReservation.AccountId,
    resourceId: mewsReservation.AssignedResourceId,
    startDate: moment(mewsReservation.StartUtc).unix(),
    endDate: moment(mewsReservation.EndUtc).unix(),
    scheduledStartDate: moment(mewsReservation.ScheduledStartUtc).unix(),
    actualStartDate: mewsReservation.ActualStartUtc
      ? moment(mewsReservation.ActualStartUtc).unix()
      : null,
    cancelledDate: mewsReservation.CancelledUtc
      ? moment(mewsReservation.CancelledUtc).unix()
      : null,
    company: mapMewsOrigin(mewsReservation.Origin),
    number: parseInt(mewsReservation.Number),
    status: mewsReservation.State,
    origin: mewsReservation.Origin,
    purpose: mewsReservation.Purpose,
    channelNumber: mewsReservation.ChannelNumber,
    channelManagerNumber: mewsReservation.ChannelManagerNumber,
    cancellationReason: mewsReservation.CancellationReason,
    options: {
      ownerCheckedIn: mewsReservation.Options.OwnerCheckedIn,
      allCompanionsCheckedIn: mewsReservation.Options.AllCompanionsCheckedIn,
      anyCompanionCheckedIn: mewsReservation.Options.AnyCompanionCheckedIn,
      connectorCheckIn: mewsReservation.Options.ConnectorCheckIn,
    },

    personCounts: mewsReservation.PersonCounts.reduce(
      (total, count) => total + count.Count,
      0,
    ),
  };
};

export const mapMewsOrigin = (
  origin: ReservationOrigin,
): ReservationCompany => {
  return MEWS_RESERVATION_ORIGINS_MAP[origin] || ReservationCompany.OTHER;
};

export const MEWS_RESERVATION_ORIGINS_MAP: Record<
  ReservationOrigin,
  ReservationCompany
> = {
  [ReservationOrigin.Distributor]: ReservationCompany.WEB,
  [ReservationOrigin.ChannelManager]: ReservationCompany.OTA,
  [ReservationOrigin.Commander]: ReservationCompany.DIRECT,
  [ReservationOrigin.Import]: ReservationCompany.OTHER,
  [ReservationOrigin.Connector]: ReservationCompany.OTHER,
  [ReservationOrigin.Navigator]: ReservationCompany.OTHER,
} as const;
