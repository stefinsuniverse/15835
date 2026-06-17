export const API_BASE_URL = 'http://4.224.186.213';

import { ACCESS_TOKEN } from './auth';

export const AUTH_TOKEN = import.meta.env.VITE_AFFORDMED_TOKEN?.trim() || ACCESS_TOKEN;

export const LOG_ID = '760914b2-fe20-47bb-96f2-73098f6f5cb2';

export const NOTIFICATION_ENDPOINT = '/evaluation-service/notifications';

export const DEFAULT_PAGE_SIZE = 10;
