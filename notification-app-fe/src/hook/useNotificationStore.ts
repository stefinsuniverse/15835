import { useContext } from 'react';
import { NotificationContext } from '../state/notificationContextValue';

export const useNotificationStore = () => {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error('useNotificationStore must be used within NotificationProvider.');
  }

  return context;
};
