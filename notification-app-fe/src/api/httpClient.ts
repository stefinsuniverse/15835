import axios from 'axios';
import { API_BASE_URL, AUTH_TOKEN } from './config';
import { logInfo, logWarning } from './logger';

export const httpClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

httpClient.interceptors.request.use((config) => {
  if (AUTH_TOKEN) {
    config.headers.Authorization = `Bearer ${AUTH_TOKEN}`;
  } else {
    logWarning('API request created without an auth token', { url: config.url });
  }

  logInfo('API request', {
    method: config.method,
    url: config.url,
    params: config.params,
  });

  return config;
});

httpClient.interceptors.response.use(
  (response) => {
    logInfo('API response', {
      url: response.config.url,
      status: response.status,
    });
    return response;
  },
  (error) => {
    logWarning('API response error', {
      url: error.config?.url,
      status: error.response?.status,
    });
    return Promise.reject(error);
  },
);
