import RefreshIcon from '@mui/icons-material/Refresh';
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  type SelectChangeEvent,
} from '@mui/material';
import type { NotificationFilter } from '../state/types';

type NotificationToolbarProps = {
  filter: NotificationFilter;
  onFilterChange: (filter: NotificationFilter) => void;
  onRefresh: () => void;
  loading: boolean;
};

export const NotificationToolbar = ({ filter, onFilterChange, onRefresh, loading }: NotificationToolbarProps) => {
  const handleChange = (event: SelectChangeEvent) => {
    onFilterChange(event.target.value as NotificationFilter);
  };

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" sx={{ mb: 2 }}>
      <FormControl size="small" sx={{ width: { xs: '100%', sm: 220 } }}>
        <InputLabel id="notification-type-label">Type</InputLabel>
        <Select labelId="notification-type-label" label="Type" value={filter} onChange={handleChange}>
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Placement">Placement</MenuItem>
          <MenuItem value="Result">Result</MenuItem>
          <MenuItem value="Event">Event</MenuItem>
        </Select>
      </FormControl>
      <Box>
        <Button variant="contained" startIcon={<RefreshIcon />} onClick={onRefresh} disabled={loading}>
          Refresh
        </Button>
      </Box>
    </Stack>
  );
};
