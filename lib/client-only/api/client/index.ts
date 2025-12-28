import axios, {AxiosRequestHeaders} from 'axios';

import {useAuthStore} from '@/lib/client-only/stores/auth/auth.store';
import {getApiBaseUrl} from '@/utils/config.utils';

// Increased timeout to 30 seconds to handle slower database queries, especially on first load
const apiClient = axios.create({timeout: 30000, baseURL: getApiBaseUrl()});

export const initializeApiClient = (): void => {
  const baseUrl = getApiBaseUrl();

  if (!baseUrl) {
    throw new Error('API Client configuration missing.');
  }
  apiClient.defaults.baseURL = baseUrl;
  apiClient.defaults.headers.common['Content-Type'] = 'application/json';
};

const requireJwtToken = (url: string): boolean => {
  const jwtRequiredEndpoints = ['conversations', 'messages', 'users'];
  return jwtRequiredEndpoints.some(endpoint => url.includes(endpoint));
};

apiClient.interceptors.request.use(
  async config => {
    try {
      const baseUrl = getApiBaseUrl();

      const url = new URL(`${baseUrl}${config.url}`).toString();

      if (requireJwtToken(url)) {
        const idToken = useAuthStore.getState().idToken;
        config.headers.Authorization = `Bearer ${idToken}`;
      }

      config.headers = {
        ...config.headers,
        'Content-Type': config.headers['Content-Type'] || 'application/json',
      } as AxiosRequestHeaders;

      return config;
    } catch (error) {
      throw new Error('Error setting up API client.');
    }
  },
  error => Promise.reject(error),
);
export default apiClient;
