export type MewsReservationsRequestBody = {
  ClientToken: string;
  AccessToken: string;
  Client: string;
  StartUtc: string;
  TimeFilter: string;
  Limitation: {
    Count: number;
    Cursor: string | null;
  };
};

type PersonCount = {
  AgeCategoryId: string;
  Count: number;
};

type ReservationOptions = {
  OwnerCheckedIn: boolean;
  AllCompanionsCheckedIn: boolean;
  AnyCompanionCheckedIn: boolean;
  ConnectorCheckIn: boolean;
};

export enum ReservationState {
  Inquired = 'Inquired',
  Confirmed = 'Confirmed',
  Started = 'Started',
  Processed = 'Processed',
  Canceled = 'Canceled',
  Optional = 'Optional',
  Requested = 'Requested',
}

export enum ReservationOrigin {
  Distributor = 'Distributor',
  ChannelManager = 'ChannelManager',
  Commander = 'Commander',
  Import = 'Import',
  Connector = 'Connector',
  Navigator = 'Navigator',
}
export enum ReservationCompany {
  OTA = 'OTA',
  Mews = 'Mews',
  WEB = 'WEB',
  OTHER = 'OTHER',
  DIRECT = 'DIRECT',
}
export enum ReservationPurpose {
  Leisure = 'Leisure',
  Business = 'Business',
  Student = 'Student',
}

export type MewsReservation = {
  Id: string;
  ServiceId: string;
  AccountId: string;
  AccountType: string;
  CreatorProfileId: string;
  UpdaterProfileId: string;
  BookerId: string;
  StartUtc: string;
  ScheduledStartUtc: string;
  ActualStartUtc: string | null;
  EndUtc: string;
  Number: string;
  State: ReservationState;
  Origin: ReservationOrigin;
  CommanderOrigin: string | null;
  OriginDetails: string | null;
  CreatedUtc: string;
  UpdatedUtc: string;
  ReleasedUtc: string | null;
  CancelledUtc: string | null;
  VoucherId: string | null;
  BusinessSegmentId: string | null;
  Options: ReservationOptions;
  QrCodeData: string | null;
  RateId: string;
  CreditCardId: string | null;
  GroupId: string | null;
  RequestedResourceCategoryId: string;
  AssignedResourceId: string;
  AssignedResourceLocked: boolean;
  AvailabilityBlockId: string | null;
  PartnerCompanyId: string | null;
  TravelAgencyId: string | null;
  ChannelNumber: string;
  ChannelManagerNumber: string;
  CancellationReason: string | null;
  Purpose: ReservationPurpose;
  PersonCounts: PersonCount[];
  AdultCount?: number;
  ChildCount?: number;
};

export type MewsReservationsResponse = {
  Reservations: MewsReservation[];
  Cursor: string;
};

export type ReservationResponse = {
  mewsId: string;
  accountType: string;
  accountId: string;
  resourceId: string | null;
  startDate: number;
  endDate: number;
  scheduledStartDate: number;
  actualStartDate: number | null;
  cancelledDate: number | null;
  number: number;
  status: ReservationState;
  origin: ReservationOrigin;
  purpose: ReservationPurpose;
  channelNumber: string;
  channelManagerNumber: string;
  cancellationReason: string | null;
  options: {
    ownerCheckedIn: boolean;
    allCompanionsCheckedIn: boolean;
    anyCompanionCheckedIn: boolean;
    connectorCheckIn: boolean;
  };
  company: ReservationCompany;
  personCounts: number;
  adultCount?: number;
  childCount?: number;
};
