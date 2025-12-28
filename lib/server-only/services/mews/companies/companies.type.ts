export type MewsCompaniesRequestBody = {
  ClientToken: string;
  AccessToken: string;
  Client: string;
  CompanyIds?: string[];
  Names?: string[];
  Limitation?: {
    Count: number;
  };
};

export type MewsCompany = {
  Id: string;
  Name: string;
  MotherCompanyId: string | null;
  InvoicingEmail: string | null;
  TaxIdentificationNumber: string | null;
  AccountingCode: string | null;
  AdditionalTaxIdentifier: string | null;
  ElectronicInvoiceIdentifier: string | null;
  Notes: string | null;
  CreatedUtc: string;
  UpdatedUtc: string;
  IsActive: boolean;
};

export type MewsCompaniesResponse = {
  Companies: MewsCompany[];
  Cursor: string;
};

export interface Company {
  id: string;
  name: string;
  motherCompanyId: string | null;
  invoicingEmail: string | null;
  taxIdentificationNumber: string | null;
  accountingCode: string | null;
  additionalTaxIdentifier: string | null;
  electronicInvoiceIdentifier: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
}
