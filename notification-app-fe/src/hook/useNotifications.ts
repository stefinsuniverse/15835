import { useCallback, useEffect } from 'react';
import { useNotificationStore } from './useNotificationStore';
import type { NotificationFilter } from '../state/types';

export const useNotifications = () => {
  const { state, loadNotifications, setFilter } = useNotificationStore();

  useEffect(() => {
    void loadNotifications();
  }, [loadNotifications]);

  const refresh = useCallback(() => {
    void loadNotifications();
  }, [loadNotifications]);

  const updateFilter = useCallback(
    (filter: NotificationFilter) => {
      setFilter(filter);
    },
    [setFilter],
  );

  return {
    notifications: state.notifications,
    loading: state.loading,
    error: state.error,
    filter: state.filters.type,
    refresh,
    setFilter: updateFilter,
  };
};
