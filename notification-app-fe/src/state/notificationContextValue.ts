import { createContext } from 'react';
import type { Notification, NotificationFilter, NotificationState } from './types';

export type NotificationContextValue = {
  state: NotificationState;
  loadNotifications: () => Promise<void>;
  setFilter: (filter: NotificationFilter) => void;
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  markAsRead: (id: string) => void;
  markAsUnread: (id: string) => void;
  isRead: (id: string) => boolean;
  replaceNotifications: (notifications: Notification[]) => void;
};

export const NotificationContext = createContext<NotificationContextValue | null>(null);
