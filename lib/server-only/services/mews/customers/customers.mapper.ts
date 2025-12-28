import {cleanName, generateEmail} from '../mews.helper';
import {Customer, MewsCustomer} from './customers.type';

export const mapMewsCustomer = (customer: MewsCustomer): Customer => {
  return {
    id: customer.Id,
    chainId: customer.ChainId,
    number: customer.Number,
    title: customer.Title,
    gender: customer.Gender,
    firstName: cleanName(customer.FirstName),
    lastName: cleanName(customer.LastName),
    secondLastName: cleanName(customer.SecondLastName),
    displayName: `${cleanName(customer.FirstName)} ${cleanName(customer.LastName)} ${cleanName(customer.SecondLastName)}`,
    nationalityCode: customer.NationalityCode,
    languageCode: customer.LanguageCode,
    birthDate: customer.BirthDate,
    birthPlace: customer.BirthPlace,
    email: customer.Email ?? generateEmail(customer),
    phone: customer.Phone,
    taxIdentificationNumber: customer.TaxIdentificationNumber,
    loyaltyCode: customer.LoyaltyCode,
    notes: customer.Notes,
    classifications: customer.Classifications,
    options: customer.Options,
    createdAt: customer.CreatedUtc,
    updatedAt: customer.UpdatedUtc,
    italianDestinationCode: customer.ItalianDestinationCode,
    italianFiscalCode: customer.ItalianFiscalCode,
    companyId: customer.CompanyId,
    isActive: customer.IsActive,
  };
};
