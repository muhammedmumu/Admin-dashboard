
import { useState, useEffect, useCallback } from 'react';
// import { client } from '../api/client';

/**
 * Custom hook for data fetching (simplified version without React Query)
 * Handles pagination, search, filtering, and basic CRUD operations
 */
export const useDataHook = ({
    url,
    queryKey,
    searchParams = {},
    enabled = true,
    mockData = [],
}) => {
    const [data, setData] = useState(mockData);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const [error, setError] = useState(null);
    const [isFetching, setIsFetching] = useState(false);
    const [total, setTotal] = useState(mockData.length);

    // Build query parameters
    const params = new URLSearchParams();
    Object.entries(searchParams).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
            params.append(key, value);
        }
    });

    const queryString = params.toString();
    const fullUrl = queryString ? `${url}?${queryString}` : url;

    // Fetch data function
    const fetchData = useCallback(async () => {
        if (!enabled || !url) return;

        setIsLoading(true);
        setIsFetching(true);
        setIsError(false);
        setError(null);

        try {
            // For now, simulate API call with mock data
            await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay

            let filteredData = [...mockData];

            // Apply search filter
            if (searchParams.search) {
                const searchTerm = searchParams.search.toLowerCase();
                filteredData = filteredData.filter(item =>
                    Object.values(item).some(value =>
                        String(value).toLowerCase().includes(searchTerm)
                    )
                );
            }

            // Apply other filters
            Object.entries(searchParams).forEach(([key, value]) => {
                if (key !== 'search' && key !== 'page' && key !== 'limit' && value) {
                    filteredData = filteredData.filter(item =>
                        String(item[key]).toLowerCase() === String(value).toLowerCase()
                    );
                }
            });

            // Apply sorting
            if (searchParams.sortBy) {
                filteredData.sort((a, b) => {
                    const aVal = a[searchParams.sortBy];
                    const bVal = b[searchParams.sortBy];
                    const order = searchParams.sortOrder === 'desc' ? -1 : 1;

                    if (aVal < bVal) return -1 * order;
                    if (aVal > bVal) return 1 * order;
                    return 0;
                });
            }

            // Apply pagination
            const page = parseInt(searchParams.page) || 0;
            const limit = parseInt(searchParams.limit) || 25;
            const startIndex = page * limit;
            const paginatedData = filteredData.slice(startIndex, startIndex + limit);

            setData(paginatedData);
            setTotal(filteredData.length);
        } catch (err) {
            setIsError(true);
            setError(err);
        } finally {
            setIsLoading(false);
            setIsFetching(false);
        }
    }, [url, searchParams, enabled, mockData]);

    // Fetch data when parameters change
    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // Simplified mutations without React Query
    const [isDeleting, setIsDeleting] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const [isCreating, setIsCreating] = useState(false);

    const deleteItem = useCallback(async (id) => {
        setIsDeleting(true);
        try {
            // Optimistically remove from UI
            setData(prev => prev.filter(item => item.id !== id));
            setTotal(prev => prev - 1);

            // Here you would make the actual API call
            // await client.delete(`${url}/${id}`);

            console.log('Item deleted:', id);
        } catch (err) {
            console.error('Delete failed:', err);
            // Revert optimistic update on error
            fetchData();
        } finally {
            setIsDeleting(false);
        }
    }, [url, fetchData]);

    const updateItem = useCallback(async ({ id, data: updateData }) => {
        setIsUpdating(true);
        try {
            // Optimistically update in UI
            setData(prev => prev.map(item =>
                item.id === id ? { ...item, ...updateData } : item
            ));

            // Here you would make the actual API call
            // await client.put(`${url}/${id}`, updateData);

            console.log('Item updated:', id, updateData);
        } catch (err) {
            console.error('Update failed:', err);
            // Revert optimistic update on error
            fetchData();
        } finally {
            setIsUpdating(false);
        }
    }, [url, fetchData]);

    const createItem = useCallback(async (newData) => {
        setIsCreating(true);
        try {
            const newItem = { ...newData, id: Date.now() }; // Generate temp ID

            // Optimistically add to UI
            setData(prev => [...prev, newItem]);
            setTotal(prev => prev + 1);

            // Here you would make the actual API call
            // await client.post(url, newData);

            console.log('Item created:', newItem);
        } catch (err) {
            console.error('Create failed:', err);
            // Revert optimistic update on error
            fetchData();
        } finally {
            setIsCreating(false);
        }
    }, [url, fetchData]);

    const refetch = useCallback(() => {
        fetchData();
    }, [fetchData]);

    return {
        // Data
        data: data || [],
        total: total || 0,
        currentPage: Math.floor((parseInt(searchParams.page) || 0)),
        totalPages: Math.ceil(total / (parseInt(searchParams.limit) || 25)),

        // Loading states
        isLoading,
        isFetching,
        isError,
        error,

        // Actions
        refetch,
        deleteItem,
        updateItem,
        createItem,

        // Mutation states
        isDeleting,
        isUpdating,
        isCreating,

        deleteError: null,
        updateError: null,
        createError: null,
    };
};

// Keep the old export for backward compatibility
const useDataHookLegacy = (queryKey, queryFn) => {
    const { data, error, isLoading } = useQuery(queryKey, queryFn);
    return { data, error, isLoading };
};

export default useDataHookLegacy;