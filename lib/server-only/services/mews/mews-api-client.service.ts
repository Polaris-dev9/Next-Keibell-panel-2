import axios from 'axios';

export const mewsApiClient = axios.create({
  baseURL: 'https://api.mews.com/api/connector/v1',
});
