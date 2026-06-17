import { useCallback, useMemo } from 'react';
import { useNotificationStore } from './useNotificationStore';

export const useReadStatus = () => {
  const { state, markAsRead, markAsUnread } = useNotificationStore();

  const readSet = useMemo(() => new Set(state.readNotifications), [state.readNotifications]);

  const isRead = useCallback((id: string) => readSet.has(id), [readSet]);

  return {
    readNotifications: state.readNotifications,
    isRead,
    markAsRead,
    markAsUnread,
  };
};
