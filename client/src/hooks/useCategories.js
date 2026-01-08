import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { categoriesAPI } from '../services/api';
import { QUERY_KEYS } from '../utils/constants';

// Get all categories with optional type filter
export function useCategories(type = null) {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORIES, type],
    queryFn: () => categoriesAPI.getAll(type ? { type } : {}),
  });
}

// Get single category by ID
export function useCategory(id) {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORIES, id],
    queryFn: () => categoriesAPI.getById(id),
    enabled: !!id,
  });
}

// Create new category
export function useAddCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: categoriesAPI.create,
    onSuccess: () => {
      toast.success('Category created successfully');
      // Invalidate all category queries
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORIES] });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Failed to create category');
    },
  });
}

// Update category
export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => categoriesAPI.update(id, data),
    onSuccess: () => {
      toast.success('Category updated successfully');
      // Invalidate all category queries
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORIES] });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Failed to update category');
    },
  });
}

// Delete category
export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: categoriesAPI.delete,
    onSuccess: () => {
      toast.success('Category deleted successfully');
      // Invalidate all category queries
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORIES] });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Failed to delete category');
    },
  });
}
