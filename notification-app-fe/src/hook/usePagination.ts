import { useCallback, useMemo } from 'react';
import { logInfo } from '../api/logger';
import { getTotalPages } from '../state/notificationUtils';
import { useNotificationStore } from './useNotificationStore';

export const usePagination = () => {
  const { state, setPage, setLimit } = useNotificationStore();

  const totalPages = useMemo(
    () => getTotalPages(state.pagination.total, state.pagination.limit),
    [state.pagination.limit, state.pagination.total],
  );

  const changePage = useCallback(
    (page: number) => {
      logInfo('Pagination control used', { page });
      setPage(page);
    },
    [setPage],
  );

  const changeLimit = useCallback(
    (limit: number) => {
      logInfo('Pagination size control used', { limit });
      setLimit(limit);
    },
    [setLimit],
  );

  return {
    page: state.pagination.page,
    limit: state.pagination.limit,
    total: state.pagination.total,
    totalPages,
    changePage,
    changeLimit,
  };
};
