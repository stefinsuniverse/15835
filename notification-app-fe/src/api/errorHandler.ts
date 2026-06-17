import axios from 'axios';
import { logError, logWarning } from './logger';

export type AppError = {
  message: string;
  status?: number;
  code?: string;
};

export const normalizeError = (error: unknown): AppError => {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;

    if (status === 401 || status === 403) {
      logWarning('Authentication failed', { status });
      return {
        status,
        code: 'AUTH_ERROR',
        message: 'Your access token is invalid or expired. Please update the configured token.',
      };
    }

    if (!error.response) {
      logError('Network request failed', { code: error.code, message: error.message });
      return {
        code: 'NETWORK_ERROR',
        message: 'Unable to reach the notification service. Please check your network connection.',
      };
    }

    logError('Server returned an error', { status, message: error.message });
    return {
      status,
      code: 'SERVER_ERROR',
      message: 'The notification service is temporarily unavailable. Please try again.',
    };
  }

  if (error instanceof Error) {
    logError('Application error', { message: error.message });
    return { code: 'APP_ERROR', message: error.message };
  }

  logError('Unexpected error', { value: String(error) });
  return { code: 'UNKNOWN_ERROR', message: 'Something went wrong while processing notifications.' };
};
