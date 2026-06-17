export type NotificationType = 'Placement' | 'Result' | 'Event';

export type Notification = {
  ID: string;
  Type: NotificationType;
  Message: string;
  Timestamp: string;
};

export type NotificationFilter = NotificationType | 'All';

export type PaginationState = {
  page: number;
  limit: number;
  total: number;
};

export type NotificationState = {
  notifications: Notification[];
  loading: boolean;
  error: string | null;
  filters: {
    type: NotificationFilter;
  };
  pagination: PaginationState;
  readNotifications: string[];
};

export type FetchNotificationsParams = {
  page: number;
  limit: number;
  notification_type?: NotificationType;
};

export type FetchNotificationsResult = {
  notifications: Notification[];
  total: number;
  page: number;
  limit: number;
};
