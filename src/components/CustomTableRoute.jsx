import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import { Box, Alert } from '@mui/material';
import TurnerDataGrid from './TurnerDataGrid';
import { useDataHook } from '../hooks/useDataHook';
import { useRouteHook } from '../hooks/useRouteHook';

// Sample data for testing
const defaultMockData = [
    { id: 1, name: 'Sample Property 1', agent: 'John Doe', type: 'Residential', price: 250000, status: 'Active' },
    { id: 2, name: 'Sample Property 2', agent: 'Jane Smith', type: 'Commercial', price: 500000, status: 'Pending' },
    { id: 3, name: 'Sample Property 3', agent: 'Bob Wilson', type: 'Residential', price: 180000, status: 'Sold' },
    { id: 4, name: 'Sample Property 4', agent: 'Alice Johnson', type: 'Commercial', price: 750000, status: 'Active' },
    { id: 5, name: 'Sample Property 5', agent: 'Mike Chen', type: 'Residential', price: 320000, status: 'Pending' },
];

/**
 * CustomTableRoute - A wrapper component that combines TurnerDataGrid with URL-based state management
 * Automatically handles data fetching, URL synchronization, and table state management
 */
const CustomTableRoute = ({
    url = '/api/mock-data',
    columns = [],
    actions = [],
    queryKey,
    prefix = 'table',
    defaults = {
        search: '',
        page: 0,
        pageSize: 25,
        sortBy: '',
        sortOrder: 'asc',
    },
    is_edit = false,
    is_delete = false,
    toolBarActions = [],
    paginationMode = 'client',
    checkboxSelection = true,
    onRowSelect,
    transformData,
    customColumns,
    enableSearch = true,
    enableFilters = true,
    onDataFetch,
    mockData = defaultMockData,
    sx = {},
    ...tableProps
}) => {
    // URL state management
    const {
        state: urlState,
        updateState,
        resetState,
    } = useRouteHook(prefix, defaults);

    // Build search parameters for API
    const searchParams = useMemo(() => {
        const params = {
            page: urlState.page || 0,
            limit: urlState.pageSize || 25,
        };

        // Add search
        if (urlState.search) {
            params.search = urlState.search;
        }

        // Add sorting
        if (urlState.sortBy) {
            params.sortBy = urlState.sortBy;
            params.sortOrder = urlState.sortOrder || 'asc';
        }

        // Add other filters from URL state
        Object.entries(urlState).forEach(([key, value]) => {
            if (!['page', 'pageSize', 'sortBy', 'sortOrder', 'search'].includes(key) &&
                value !== undefined && value !== null && value !== '') {
                params[key] = value;
            }
        });

        return params;
    }, [urlState]);

    // Data fetching with simplified hook
    const {
        data,
        total,
        currentPage,
        totalPages,
        isLoading,
        isFetching,
        isError,
        error,
        refetch,
        deleteItem,
        updateItem,
        createItem,
        isDeleting,
        isUpdating,
        isCreating,
        deleteError,
        updateError,
        createError,
    } = useDataHook({
        url,
        queryKey: queryKey || ['table-data', url],
        searchParams,
        enabled: true,
        mockData,
    });

    // Transform data if transformer provided
    const transformedData = useMemo(() => {
        if (transformData && data) {
            return transformData(data);
        }
        return data;
    }, [data, transformData]);

    // Notify parent of data fetch
    React.useEffect(() => {
        if (onDataFetch && data) {
            onDataFetch(data, { total, currentPage, totalPages });
        }
    }, [data, total, currentPage, totalPages, onDataFetch]);

    // Enhanced columns with custom additions
    const enhancedColumns = useMemo(() => {
        if (customColumns) {
            return customColumns(columns, { data: transformedData, state: urlState });
        }
        return columns;
    }, [columns, customColumns, transformedData, urlState]);

    // Handle pagination
    const handlePageChange = (newPage) => {
        updateState({ page: newPage });
    };

    // Handle page size change
    const handlePageSizeChange = (newPageSize) => {
        updateState({ pageSize: newPageSize, page: 0 });
    };

    // Handle search
    const handleSearch = (searchValue) => {
        updateState({ search: searchValue, page: 0 });
    };

    // Handle sorting
    const handleSort = (sortModel) => {
        if (sortModel.length > 0) {
            const { field, sort } = sortModel[0];
            updateState({ sortBy: field, sortOrder: sort, page: 0 });
        } else {
            updateState({ sortBy: '', sortOrder: 'asc', page: 0 });
        }
    };

    // Handle filtering
    const handleFilter = (filterModel) => {
        const filterUpdates = { page: 0 }; // Reset page when filtering

        filterModel.items.forEach((item) => {
            if (item.value !== undefined && item.value !== null && item.value !== '') {
                filterUpdates[item.field] = item.value;
            }
        });

        updateState(filterUpdates);
    };

    // Handle row selection
    const handleSelectionModelChange = (newSelectionModel) => {
        if (onRowSelect) {
            const selectedRows = transformedData.filter(row =>
                newSelectionModel.includes(row.id)
            );
            onRowSelect(selectedRows, newSelectionModel);
        }
    };

    // Handle refresh
    const handleRefresh = () => {
        refetch();
    };

    // Handle download
    const handleDownload = () => {
        // Create CSV from current data
        if (transformedData.length === 0) {
            return;
        }

        const headers = enhancedColumns
            .filter(col => col.field !== 'actions')
            .map(col => col.headerName || col.field);

        const csvContent = [
            headers.join(','),
            ...transformedData.map(row =>
                enhancedColumns
                    .filter(col => col.field !== 'actions')
                    .map(col => {
                        const value = row[col.field] || '';
                        return `"${String(value).replace(/"/g, '""')}"`;
                    })
                    .join(',')
            )
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `table-data-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        window.URL.revokeObjectURL(url);
    };

    // Enhanced actions with delete/edit handlers
    const enhancedActions = useMemo(() => {
        const baseActions = [...actions];

        if (is_edit) {
            baseActions.unshift({
                label: 'Edit',
                onClick: (row) => {
                    if (updateItem) {
                        // You can customize this to open an edit dialog
                        console.log('Edit row:', row);
                        // updateItem({ id: row.id, data: updatedData });
                    }
                },
            });
        }

        if (is_delete) {
            baseActions.push({
                label: 'Delete',
                onClick: (row) => {
                    if (deleteItem && window.confirm('Are you sure you want to delete this item?')) {
                        deleteItem(row.id);
                    }
                },
            });
        }

        return baseActions;
    }, [actions, is_edit, is_delete, deleteItem, updateItem]);

    // Enhanced toolbar actions
    const enhancedToolBarActions = useMemo(() => {
        return toolBarActions.map(action => ({
            ...action,
            value: urlState[action.field] || action.value,
            onChange: (value) => {
                updateState({ [action.field]: value, page: 0 });
                if (action.onChange) {
                    action.onChange(value);
                }
            },
        }));
    }, [toolBarActions, urlState, updateState]);

    // Build sort model for DataGrid
    const sortModel = useMemo(() => {
        if (urlState.sortBy) {
            return [{ field: urlState.sortBy, sort: urlState.sortOrder }];
        }
        return [];
    }, [urlState.sortBy, urlState.sortOrder]);

    // Error display
    if (isError) {
        return (
            <Alert severity="error" sx={{ m: 2 }}>
                {error?.message || 'An error occurred while loading data'}
                <Box sx={{ mt: 1 }}>
                    <button onClick={handleRefresh}>
                        Try Again
                    </button>
                </Box>
            </Alert>
        );
    }

    return (
        <Box sx={{ width: '100%', ...sx }}>
            {/* Mutation errors */}
            {deleteError && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    Delete failed: {deleteError.message}
                </Alert>
            )}
            {updateError && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    Update failed: {updateError.message}
                </Alert>
            )}
            {createError && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    Create failed: {createError.message}
                </Alert>
            )}

            <TurnerDataGrid
                // Data
                columns={enhancedColumns}
                rows={transformedData}
                loading={isLoading || isFetching || isDeleting || isUpdating || isCreating}

                // Actions
                is_edit={is_edit}
                is_delete={is_delete}
                actions={enhancedActions}

                // Toolbar
                toolBarActions={enhancedToolBarActions}
                onSearch={enableSearch ? handleSearch : undefined}
                onRefresh={handleRefresh}
                onDownload={handleDownload}

                // Pagination
                paginationMode={paginationMode}
                page={urlState.page || 0}
                pageSize={urlState.pageSize || 25}
                rowCount={total}
                onPageChange={handlePageChange}

                // Sorting
                sortModel={sortModel}
                onSort={handleSort}

                // Filtering
                onFilter={enableFilters ? handleFilter : undefined}

                // Selection
                checkboxSelection={checkboxSelection}
                onSelectionModelChange={handleSelectionModelChange}

                {...tableProps}
            />
        </Box>
    );
};

CustomTableRoute.propTypes = {
    // Required
    url: PropTypes.string.isRequired,
    columns: PropTypes.array.isRequired,

    // Optional configuration
    actions: PropTypes.array,
    queryKey: PropTypes.array,
    prefix: PropTypes.string,
    defaults: PropTypes.object,

    // Table features
    is_edit: PropTypes.bool,
    is_delete: PropTypes.bool,
    toolBarActions: PropTypes.array,
    paginationMode: PropTypes.oneOf(['client', 'server']),
    checkboxSelection: PropTypes.bool,
    enableSearch: PropTypes.bool,
    enableFilters: PropTypes.bool,

    // Callbacks
    onRowSelect: PropTypes.func,
    onDataFetch: PropTypes.func,
    transformData: PropTypes.func,
    customColumns: PropTypes.func,

    // Styling
    sx: PropTypes.object,
};

export default CustomTableRoute;