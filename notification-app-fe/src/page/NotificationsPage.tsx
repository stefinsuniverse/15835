import { Alert, Box, Card, CardContent, Pagination, Snackbar, Stack, Typography } from '@mui/material';
import { useMemo, useState } from 'react';
import { NotificationDialog } from '../component/NotificationDialog';
import { NotificationList } from '../component/NotificationList';
import { NotificationToolbar } from '../component/NotificationToolbar';
import { PageHeader } from '../component/PageHeader';
import { useNotifications } from '../hook/useNotifications';
import { usePagination } from '../hook/usePagination';
import { useReadStatus } from '../hook/useReadStatus';
import type { Notification } from '../state/types';

export default function NotificationsPage() {
  const { notifications, loading, error, filter, refresh, setFilter } = useNotifications();
  const { page, totalPages, changePage, total } = usePagination();
  const { isRead, markAsRead, markAsUnread } = useReadStatus();
  const [selected, setSelected] = useState<Notification | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const selectedRead = useMemo(() => (selected ? isRead(selected.ID) : false), [isRead, selected]);

  const handleOpen = (notification: Notification) => {
    setSelected(notification);
    if (!isRead(notification.ID)) {
      markAsRead(notification.ID);
      setSnackbarOpen(true);
    }
  };

  const handleMarkUnread = () => {
    if (selected) {
      markAsUnread(selected.ID);
    }
  };

  return (
    <Box>
      <PageHeader
        title="Notifications"
        subtitle="Browse campus hiring updates with server-side filtering and pagination."
      />

      <NotificationToolbar filter={filter} onFilterChange={setFilter} onRefresh={refresh} loading={loading} />

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {!loading && !error && notifications.length === 0 && (
        <Card>
          <CardContent>
            <Typography variant="h6">No notifications found</Typography>
            <Typography color="text.secondary">Try a different notification type or refresh the list.</Typography>
          </CardContent>
        </Card>
      )}

      {notifications.length > 0 && (
        <Stack spacing={2}>
          <NotificationList notifications={notifications} loading={loading} isRead={isRead} onOpen={handleOpen} />
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            alignItems={{ xs: 'stretch', sm: 'center' }}
            justifyContent="space-between"
            spacing={2}
          >
            <Typography color="text.secondary">
              Page {page} of {totalPages} · {total} total
            </Typography>
            <Pagination
              count={totalPages}
              page={page}
              onChange={(_, nextPage) => changePage(nextPage)}
              color="primary"
              shape="rounded"
            />
          </Stack>
        </Stack>
      )}

      <NotificationDialog
        open={Boolean(selected)}
        notification={selected}
        read={selectedRead}
        onClose={() => setSelected(null)}
        onMarkUnread={handleMarkUnread}
      />

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2500}
        onClose={() => setSnackbarOpen(false)}
        message="Notification marked as read"
      />
    </Box>
  );
}
