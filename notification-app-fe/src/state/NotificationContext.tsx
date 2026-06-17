import { useCallback, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { normalizeError } from '../api/errorHandler';
import { DEFAULT_PAGE_SIZE } from '../api/config';
import { fetchNotifications } from '../api/notifications';
import { logError, logInfo } from '../api/logger';
import { toggleReadId } from './notificationUtils';
import type {
  FetchNotificationsResult,
  Notification,
  NotificationFilter,
  NotificationState,
  NotificationType,
} from './types';
import { NotificationContext } from './notificationContextValue';

const READ_STORAGE_KEY = 'affordmed.readNotifications';

type NotificationAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: FetchNotificationsResult }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'SET_FILTER'; payload: NotificationFilter }
  | { type: 'SET_PAGE'; payload: number }
  | { type: 'SET_LIMIT'; payload: number }
  | { type: 'SET_READ_IDS'; payload: string[] }
  | { type: 'MARK_READ'; payload: string }
  | { type: 'MARK_UNREAD'; payload: string }
  | { type: 'SET_NOTIFICATIONS'; payload: Notification[] };

const initialState: NotificationState = {
  notifications: [],
  loading: false,
  error: null,
  filters: {
    type: 'All',
  },
  pagination: {
    page: 1,
    limit: DEFAULT_PAGE_SIZE,
    total: 0,
  },
  readNotifications: [],
};

const readStoredIds = () => {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const parsed = JSON.parse(window.localStorage.getItem(READ_STORAGE_KEY) ?? '[]');
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch (error) {
    logError('Failed to read persisted read status', { error: String(error) });
    return [];
  }
};

const persistReadIds = (ids: string[]) => {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(ids));
};

const reducer = (state: NotificationState, action: NotificationAction): NotificationState => {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_SUCCESS':
      return {
        ...state,
        loading: false,
        error: null,
        notifications: action.payload.notifications,
        pagination: {
          page: action.payload.page,
          limit: action.payload.limit,
          total: action.payload.total,
        },
      };
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload, notifications: [] };
    case 'SET_FILTER':
      return {
        ...state,
        filters: { type: action.payload },
        pagination: { ...state.pagination, page: 1 },
      };
    case 'SET_PAGE':
      return { ...state, pagination: { ...state.pagination, page: action.payload } };
    case 'SET_LIMIT':
      return { ...state, pagination: { ...state.pagination, limit: action.payload, page: 1 } };
    case 'SET_READ_IDS':
      return { ...state, readNotifications: action.payload };
    case 'MARK_READ':
      return { ...state, readNotifications: toggleReadId(state.readNotifications, action.payload, true) };
    case 'MARK_UNREAD':
      return { ...state, readNotifications: toggleReadId(state.readNotifications, action.payload, false) };
    case 'SET_NOTIFICATIONS':
      return { ...state, notifications: action.payload };
    default:
      return state;
  }
};

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    dispatch({ type: 'SET_READ_IDS', payload: readStoredIds() });
  }, []);

  useEffect(() => {
    persistReadIds(state.readNotifications);
  }, [state.readNotifications]);

  const loadNotifications = useCallback(async () => {
    dispatch({ type: 'FETCH_START' });
    try {
      const selectedType = state.filters.type === 'All' ? undefined : (state.filters.type as NotificationType);
      const result = await fetchNotifications({
        page: state.pagination.page,
        limit: state.pagination.limit,
        notification_type: selectedType,
      });
      dispatch({ type: 'FETCH_SUCCESS', payload: result });
    } catch (error) {
      const normalized = normalizeError(error);
      dispatch({ type: 'FETCH_ERROR', payload: normalized.message });
    }
  }, [state.filters.type, state.pagination.limit, state.pagination.page]);

  const setFilter = useCallback((filter: NotificationFilter) => {
    logInfo('Filter changed', { filter });
    dispatch({ type: 'SET_FILTER', payload: filter });
  }, []);

  const setPage = useCallback((page: number) => {
    logInfo('Pagination page changed', { page });
    dispatch({ type: 'SET_PAGE', payload: page });
  }, []);

  const setLimit = useCallback((limit: number) => {
    logInfo('Pagination limit changed', { limit });
    dispatch({ type: 'SET_LIMIT', payload: limit });
  }, []);

  const markAsRead = useCallback((id: string) => {
    logInfo('Notification marked as read', { id });
    dispatch({ type: 'MARK_READ', payload: id });
  }, []);

  const markAsUnread = useCallback((id: string) => {
    logInfo('Notification marked as unread', { id });
    dispatch({ type: 'MARK_UNREAD', payload: id });
  }, []);

  const isRead = useCallback((id: string) => state.readNotifications.includes(id), [state.readNotifications]);

  const replaceNotifications = useCallback((notifications: Notification[]) => {
    dispatch({ type: 'SET_NOTIFICATIONS', payload: notifications });
  }, []);

  const value = useMemo(
    () => ({
      state,
      loadNotifications,
      setFilter,
      setPage,
      setLimit,
      markAsRead,
      markAsUnread,
      isRead,
      replaceNotifications,
    }),
    [isRead, loadNotifications, markAsRead, markAsUnread, replaceNotifications, setFilter, setLimit, setPage, state],
  );

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
};
