import { Box, CircularProgress } from '@mui/material';
import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const NotificationsPage = lazy(() => import('../page/NotificationsPage'));

const RouteFallback = () => (
  <Box sx={{ display: 'grid', minHeight: '40vh', placeItems: 'center' }}>
    <CircularProgress />
  </Box>
);

export const AppRoutes = () => (
  <Suspense fallback={<RouteFallback />}>
    <Routes>
      <Route path="/" element={<Navigate to="/notifications" replace />} />
      <Route path="/notifications" element={<NotificationsPage />} />
      <Route path="*" element={<Navigate to="/notifications" replace />} />
    </Routes>
  </Suspense>
);
