import type { FetchNotificationsResult, Notification, NotificationType } from './types';

const isNotificationType = (value: unknown): value is NotificationType =>
  value === 'Placement' || value === 'Result' || value === 'Event';

export const isValidNotification = (value: unknown): value is Notification => {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    typeof record.ID === 'string' &&
    isNotificationType(record.Type) &&
    typeof record.Message === 'string' &&
    typeof record.Timestamp === 'string' &&
    Number.isFinite(Date.parse(record.Timestamp.replace(' ', 'T')))
  );
};

export const parseNotificationsPayload = (
  payload: unknown,
  fallbackPage: number,
  fallbackLimit: number,
): FetchNotificationsResult => {
  const record = payload && typeof payload === 'object' ? (payload as Record<string, unknown>) : null;
  const candidateList =
    Array.isArray(payload)
      ? payload
      : Array.isArray(record?.notifications)
        ? record.notifications
        : Array.isArray(record?.data)
          ? record.data
          : Array.isArray(record?.items)
            ? record.items
            : null;

  if (!candidateList) {
    throw new Error('The notification service returned an unexpected response format.');
  }

  if (!candidateList.every(isValidNotification)) {
    throw new Error('The notification service returned invalid notification data.');
  }

  const total =
    typeof record?.total === 'number'
      ? record.total
      : typeof record?.totalCount === 'number'
        ? record.totalCount
        : candidateList.length;

  const page = typeof record?.page === 'number' ? record.page : fallbackPage;
  const limit = typeof record?.limit === 'number' ? record.limit : fallbackLimit;

  return {
    notifications: candidateList,
    total,
    page,
    limit,
  };
};

export const getTotalPages = (total: number, limit: number) => Math.max(1, Math.ceil(total / limit));

export const toggleReadId = (current: string[], id: string, read: boolean) => {
  const next = new Set(current);
  if (read) {
    next.add(id);
  } else {
    next.delete(id);
  }
  return [...next];
};
