import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { logInfo } from '../api/logger';

export const RouteLogger = () => {
  const location = useLocation();

  useEffect(() => {
    logInfo('Route changed', { pathname: location.pathname, search: location.search });
  }, [location.pathname, location.search]);

  return null;
};
