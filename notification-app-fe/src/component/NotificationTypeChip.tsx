import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import EventIcon from '@mui/icons-material/Event';
import { Chip } from '@mui/material';
import type { NotificationType } from '../state/types';

const chipConfig: Record<NotificationType, { color: 'success' | 'info' | 'warning'; icon: JSX.Element }> = {
  Placement: { color: 'success', icon: <BusinessCenterIcon /> },
  Result: { color: 'info', icon: <EmojiEventsIcon /> },
  Event: { color: 'warning', icon: <EventIcon /> },
};

export const NotificationTypeChip = ({ type }: { type: NotificationType }) => {
  const config = chipConfig[type];
  return <Chip size="small" icon={config.icon} label={type} color={config.color} variant="outlined" />;
};
