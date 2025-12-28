import {mewsApiClient} from '../mews-api-client.service';
import {mapMewsCompany} from './companies.mapper';
import {
  MewsCompaniesRequestBody,
  MewsCompaniesResponse,
} from './companies.type';

export const getAllCompaniesService = async (
  body: MewsCompaniesRequestBody,
) => {
  const response = await mewsApiClient.post<MewsCompaniesResponse>(
    '/companies/getAll',
    body,
  );
  return {
    Companies: response.data.Companies.map(mapMewsCompany),
    Cursor: response.data.Cursor,
  };
};
