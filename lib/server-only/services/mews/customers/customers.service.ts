import {mewsApiClient} from '../mews-api-client.service';
import {mapMewsCustomer} from './customers.mapper';
import {
  MewsCustomersRequestBody,
  MewsCustomersResponse,
} from './customers.type';

export const getAllCustomersService = async (
  body: MewsCustomersRequestBody,
) => {
  const response = await mewsApiClient.post<MewsCustomersResponse>(
    '/customers/getAll',
    body,
  );
  return {
    Customers: response.data.Customers.map(mapMewsCustomer),
    Cursor: response.data.Cursor,
  };
};
