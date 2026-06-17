import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Typography } from '@mui/material';
import { NotificationTypeChip } from './NotificationTypeChip';
import { StatusChip } from './StatusChip';
import type { Notification } from '../state/types';

type NotificationDialogProps = {
  notification: Notification | null;
  open: boolean;
  read: boolean;
  onClose: () => void;
  onMarkUnread: () => void;
};

export const NotificationDialog = ({ notification, open, read, onClose, onMarkUnread }: NotificationDialogProps) => (
  <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
    <DialogTitle>Notification Details</DialogTitle>
    <DialogContent>
      {notification && (
        <Stack spacing={2} sx={{ pt: 1 }}>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <NotificationTypeChip type={notification.Type} />
            <StatusChip read={read} />
          </Stack>
          <Typography variant="h6" sx={{ overflowWrap: 'anywhere' }}>
            {notification.Message}
          </Typography>
          <Typography color="text.secondary">{new Date(notification.Timestamp.replace(' ', 'T')).toLocaleString()}</Typography>
        </Stack>
      )}
    </DialogContent>
    <DialogActions>
      <Button onClick={onMarkUnread} disabled={!notification || !read}>
        Mark unread
      </Button>
      <Button variant="contained" onClick={onClose}>
        Close
      </Button>
    </DialogActions>
  </Dialog>
);
