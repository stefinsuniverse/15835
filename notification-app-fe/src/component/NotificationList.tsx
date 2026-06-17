import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { NotificationTypeChip } from './NotificationTypeChip';
import { StatusChip } from './StatusChip';
import type { Notification } from '../state/types';

type NotificationListProps = {
  notifications: Notification[];
  loading: boolean;
  isRead: (id: string) => boolean;
  onOpen: (notification: Notification) => void;
};

const formatTimestamp = (timestamp: string) => new Date(timestamp.replace(' ', 'T')).toLocaleString();

export const NotificationList = ({ notifications, loading, isRead, onOpen }: NotificationListProps) => {
  const theme = useTheme();
  const isTable = useMediaQuery(theme.breakpoints.up('md'));

  if (loading) {
    return (
      <Stack spacing={1.5}>
        {[1, 2, 3, 4].map((item) => (
          <Skeleton key={item} variant="rounded" height={72} />
        ))}
      </Stack>
    );
  }

  if (isTable) {
    return (
      <TableContainer component={Card}>
        <Table aria-label="Notifications">
          <TableHead>
            <TableRow>
              <TableCell>Type</TableCell>
              <TableCell>Message</TableCell>
              <TableCell>Timestamp</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {notifications.map((notification) => {
              const read = isRead(notification.ID);
              return (
                <TableRow
                  key={notification.ID}
                  hover
                  onClick={() => onOpen(notification)}
                  sx={{
                    cursor: 'pointer',
                    bgcolor: read ? 'inherit' : 'rgba(27, 94, 32, 0.08)',
                  }}
                >
                  <TableCell>
                    <NotificationTypeChip type={notification.Type} />
                  </TableCell>
                  <TableCell sx={{ fontWeight: read ? 500 : 800, overflowWrap: 'anywhere' }}>{notification.Message}</TableCell>
                  <TableCell>{formatTimestamp(notification.Timestamp)}</TableCell>
                  <TableCell>
                    <StatusChip read={read} />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    );
  }

  return (
    <Stack spacing={1.5}>
      {notifications.map((notification) => {
        const read = isRead(notification.ID);
        return (
          <Card
            key={notification.ID}
            sx={{
              bgcolor: read ? 'background.paper' : 'rgba(27, 94, 32, 0.08)',
            }}
          >
            <CardActionArea onClick={() => onOpen(notification)}>
              <CardContent>
                <Stack spacing={1.25}>
                  <Stack direction="row" spacing={1} justifyContent="space-between" alignItems="center" useFlexGap>
                    <NotificationTypeChip type={notification.Type} />
                    <StatusChip read={read} />
                  </Stack>
                  <Typography fontWeight={read ? 600 : 800} sx={{ overflowWrap: 'anywhere' }}>
                    {notification.Message}
                  </Typography>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      {formatTimestamp(notification.Timestamp)}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </CardActionArea>
          </Card>
        );
      })}
    </Stack>
  );
};
