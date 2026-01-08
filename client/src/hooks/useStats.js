import { useQuery } from '@tanstack/react-query';
import { statsAPI } from '../services/api';
import { QUERY_KEYS } from '../utils/constants';

// Get summary statistics
export function useSummaryStats(filters = {}) {
  return useQuery({
    queryKey: [QUERY_KEYS.STATS_SUMMARY, filters],
    queryFn: () => statsAPI.getSummary(filters),
  });
}

// Get statistics by category
export function useStatsByCategory(filters = {}) {
  return useQuery({
    queryKey: [QUERY_KEYS.STATS_BY_CATEGORY, filters],
    queryFn: () => statsAPI.getByCategory(filters),
  });
}

// Get trend statistics
export function useTrendsStats(params = {}) {
  return useQuery({
    queryKey: [QUERY_KEYS.STATS_TRENDS, params],
    queryFn: () => statsAPI.getTrends(params),
  });
}
