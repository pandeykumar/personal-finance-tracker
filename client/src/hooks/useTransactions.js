import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { transactionsAPI } from '../services/api';
import { QUERY_KEYS } from '../utils/constants';

// Get all transactions with optional filters
export function useTransactions(filters = {}) {
  return useQuery({
    queryKey: [QUERY_KEYS.TRANSACTIONS, filters],
    queryFn: () => transactionsAPI.getAll(filters),
  });
}

// Get single transaction by ID
export function useTransaction(id) {
  return useQuery({
    queryKey: [QUERY_KEYS.TRANSACTIONS, id],
    queryFn: () => transactionsAPI.getById(id),
    enabled: !!id,
  });
}

// Create new transaction
export function useAddTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: transactionsAPI.create,
    onSuccess: () => {
      toast.success('Transaction added successfully');
      // Invalidate and refetch transactions and stats
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TRANSACTIONS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.STATS_SUMMARY] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.STATS_BY_CATEGORY] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.STATS_TRENDS] });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Failed to add transaction');
    },
  });
}

// Update transaction
export function useUpdateTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => transactionsAPI.update(id, data),
    onMutate: async ({ id, data }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: [QUERY_KEYS.TRANSACTIONS] });

      // Snapshot previous value
      const previousTransactions = queryClient.getQueryData([QUERY_KEYS.TRANSACTIONS]);

      // Optimistically update
      queryClient.setQueryData([QUERY_KEYS.TRANSACTIONS], (old) => {
        if (!old) return old;
        return {
          ...old,
          transactions: old.transactions.map((t) =>
            t.id === id ? { ...t, ...data } : t
          ),
        };
      });

      return { previousTransactions };
    },
    onSuccess: () => {
      toast.success('Transaction updated successfully');
    },
    onError: (err, variables, context) => {
      toast.error(err?.response?.data?.message || 'Failed to update transaction');
      // Rollback on error
      if (context?.previousTransactions) {
        queryClient.setQueryData([QUERY_KEYS.TRANSACTIONS], context.previousTransactions);
      }
    },
    onSettled: () => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TRANSACTIONS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.STATS_SUMMARY] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.STATS_BY_CATEGORY] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.STATS_TRENDS] });
    },
  });
}

// Delete transaction
export function useDeleteTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: transactionsAPI.delete,
    onMutate: async (id) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: [QUERY_KEYS.TRANSACTIONS] });

      // Snapshot previous value
      const previousTransactions = queryClient.getQueryData([QUERY_KEYS.TRANSACTIONS]);

      // Optimistically remove
      queryClient.setQueryData([QUERY_KEYS.TRANSACTIONS], (old) => {
        if (!old) return old;
        return {
          ...old,
          transactions: old.transactions.filter((t) => t.id !== id),
          pagination: {
            ...old.pagination,
            total: old.pagination.total - 1,
          },
        };
      });

      return { previousTransactions };
    },
    onSuccess: () => {
      toast.success('Transaction deleted successfully');
    },
    onError: (err, variables, context) => {
      toast.error(err?.response?.data?.message || 'Failed to delete transaction');
      // Rollback on error
      if (context?.previousTransactions) {
        queryClient.setQueryData([QUERY_KEYS.TRANSACTIONS], context.previousTransactions);
      }
    },
    onSettled: () => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TRANSACTIONS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.STATS_SUMMARY] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.STATS_BY_CATEGORY] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.STATS_TRENDS] });
    },
  });
}
