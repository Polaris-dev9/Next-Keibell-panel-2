import {Company, MewsCompany} from './companies.type';

export const mapMewsCompany = (company: MewsCompany): Company => {
  return {
    id: company.Id,
    name: company.Name,
    motherCompanyId: company.MotherCompanyId,
    invoicingEmail: company.InvoicingEmail,
    taxIdentificationNumber: company.TaxIdentificationNumber,
    accountingCode: company.AccountingCode,
    additionalTaxIdentifier: company.AdditionalTaxIdentifier,
    electronicInvoiceIdentifier: company.ElectronicInvoiceIdentifier,
    notes: company.Notes,
    createdAt: company.CreatedUtc,
    updatedAt: company.UpdatedUtc,
    isActive: company.IsActive,
  };
};
