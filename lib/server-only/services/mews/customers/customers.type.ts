export type MewsCustomersRequestBody = {
  ClientToken: string;
  AccessToken: string;
  Client: string;
  CustomerIds?: string[];
  Emails?: string[];
  FirstNames?: string[];
  LastNames?: string[];
  LoyaltyCodes?: string[];
  Limitation?: {
    Count: number;
  };
  Extent?: {
    Customers: boolean;
    Documents: boolean;
    Addresses: boolean;
  };
};

export type MewsCustomerDetailResponse = {
  Customer: MewsCustomer;
};

export type MewsCustomersResponse = {
  Customers: MewsCustomer[];
  Cursor?: string;
};

export type MewsCustomer = {
  Id: string;
  ChainId: string;
  Number: string;
  Title?: 'Mister' | 'Miss' | 'Misses';
  Gender?: 'Male' | 'Female' | 'Other';
  FirstName?: string;
  LastName: string;
  SecondLastName?: string;
  NationalityCode?: string;
  LanguageCode?: string;
  BirthDate?: string;
  BirthPlace?: string;
  Email?: string;
  Phone?: string;
  TaxIdentificationNumber?: string;
  LoyaltyCode?: string;
  Notes?: string;
  Classifications: CustomerClassification[];
  Options: CustomerOption[];
  CreatedUtc: string;
  UpdatedUtc: string;
  ItalianDestinationCode?: string;
  ItalianFiscalCode?: string;
  CompanyId?: string;
  IsActive: boolean;
};

export type CustomerClassification =
  | 'PaymasterAccount'
  | 'Blacklist'
  | 'Media'
  | 'LoyaltyProgram'
  | 'PreviousComplaint'
  | 'Returning'
  | 'Staff'
  | 'FriendOrFamily'
  | 'TopManagement'
  | 'Important'
  | 'VeryImportant'
  | 'Problematic'
  | 'Cashlist'
  | 'DisabledPerson'
  | 'Military'
  | 'Airline'
  | 'HealthCompliant'
  | 'InRoom'
  | 'WaitingForRoom'
  | 'Student';

export type CustomerOption =
  | 'SendMarketingEmails'
  | 'Invoiceable'
  | 'BillAddressObjection'
  | 'SendMarketingPostalMail'
  | 'SendPartnerMarketingEmails'
  | 'SendPartnerMarketingPostalMail'
  | 'WithdrawCardConsent';

export interface Customer {
  id: string;
  chainId: string;
  number: string;
  title?: string;
  gender?: string;
  firstName?: string;
  lastName: string;
  secondLastName?: string;
  nationalityCode?: string;
  languageCode?: string;
  displayName?: string;
  birthDate?: string;
  birthPlace?: string;
  email?: string;
  phone?: string;
  taxIdentificationNumber?: string;
  loyaltyCode?: string;
  notes?: string;
  classifications: string[];
  options: string[];
  createdAt: string;
  updatedAt: string;
  italianDestinationCode?: string;
  italianFiscalCode?: string;
  companyId?: string;
  isActive: boolean;
}
