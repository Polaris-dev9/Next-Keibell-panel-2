import {mewsApiClient} from '../mews-api-client.service';
import {mapMewsResource} from './resources.mapper';
import {
  MewsResourcesRequestBody,
  MewsResourcesResponse,
} from './resources.type';

export const getAllResourcesService = async (
  body: MewsResourcesRequestBody,
) => {
  const response = await mewsApiClient.post<MewsResourcesResponse>(
    '/resources/getAll',
    body,
  );
  return {
    Resources: response.data.Resources.map(mapMewsResource),
    Cursor: response.data.Cursor,
  };
};
