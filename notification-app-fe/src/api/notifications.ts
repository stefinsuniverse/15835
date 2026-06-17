import { NOTIFICATION_ENDPOINT } from './config';
import { httpClient } from './httpClient';
import { parseNotificationsPayload } from '../state/notificationUtils';
import type { FetchNotificationsParams, FetchNotificationsResult } from '../state/types';

export const fetchNotifications = async ({
  page,
  limit,
  notification_type,
}: FetchNotificationsParams): Promise<FetchNotificationsResult> => {
  const response = await httpClient.get(NOTIFICATION_ENDPOINT, {
    params: {
      page,
      limit,
      ...(notification_type ? { notification_type } : {}),
    },
  });

  return parseNotificationsPayload(response.data, page, limit);
};
