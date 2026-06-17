import { Chip } from '@mui/material';

export const StatusChip = ({ read }: { read: boolean }) => (
  <Chip
    size="small"
    label={read ? 'Read' : 'Unread'}
    color={read ? 'default' : 'primary'}
    variant={read ? 'outlined' : 'filled'}
  />
);
