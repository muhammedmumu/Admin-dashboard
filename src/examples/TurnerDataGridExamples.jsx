import React from 'react';
import { Box, Typography, Stack, Chip } from '@mui/material';
import { Person, Business, Home, Edit, Delete, Visibility } from '@mui/icons-material';
import CustomTableRoute from '../CustomTableRoute';
import TurnerDataGrid from '../TurnerDataGrid';

/**
 * Example usage of the new TurnerDataGrid and CustomTableRoute components
 */

// Sample columns configuration
const propertyColumns = [
    {
        field: 'id',
        headerName: 'ID',
        width: 80,
        type: 'number',
    },
    {
        field: 'propertyName',
        headerName: 'Property Name',
        width: 200,
        flex: 1,
    },
    {
        field: 'agent',
        headerName: 'Agent',
        width: 150,
        renderCell: (params) => (
            <Stack direction="row" spacing={1} alignItems="center">
                <Person fontSize="small" />
                <Typography variant="body2">{params.value}</Typography>
            </Stack>
        ),
    },
    {
        field: 'propertyType',
        headerName: 'Type',
        width: 120,
        renderCell: (params) => (
            <Chip
                label={params.value}
                size="small"
                color={params.value === 'Commercial' ? 'primary' : 'secondary'}
                icon={params.value === 'Commercial' ? <Business /> : <Home />}
            />
        ),
    },
    {
        field: 'price',
        headerName: 'Price',
        width: 130,
        type: 'number',
        valueFormatter: (params) => `$${params.value?.toLocaleString()}`,
    },
    {
        field: 'status',
        headerName: 'Status',
        width: 120,
        renderCell: (params) => (
            <Chip
                label={params.value}
                size="small"
                color={
                    params.value === 'Active' ? 'success' :
                        params.value === 'Pending' ? 'warning' : 'error'
                }
            />
        ),
    },
    {
        field: 'lastUpdated',
        headerName: 'Last Updated',
        width: 150,
        type: 'date',
        valueGetter: (params) => new Date(params.value),
    },
];

// Sample actions configuration
const propertyActions = [
    {
        icon: <Visibility fontSize="small" />,
        label: 'View Details',
        onClick: (row) => {
            console.log('View details for:', row);
            // Navigate to detail page or open modal
        },
    },
    {
        icon: <Edit fontSize="small" />,
        label: 'Edit Property',
        onClick: (row) => {
            console.log('Edit property:', row);
            // Open edit dialog or navigate to edit page
        },
    },
];

// Sample toolbar actions (filters)
const propertyToolbarActions = [
    {
        type: 'select',
        field: 'propertyType',
        label: 'Property Type',
        options: [
            { value: '', label: 'All Types' },
            { value: 'residential', label: 'Residential' },
            { value: 'commercial', label: 'Commercial' },
        ],
    },
    {
        type: 'select',
        field: 'status',
        label: 'Status',
        options: [
            { value: '', label: 'All Status' },
            { value: 'active', label: 'Active' },
            { value: 'pending', label: 'Pending' },
            { value: 'sold', label: 'Sold' },
        ],
    },
    {
        type: 'select',
        field: 'agent',
        label: 'Agent',
        options: [
            { value: '', label: 'All Agents' },
            { value: 'john-doe', label: 'John Doe' },
            { value: 'jane-smith', label: 'Jane Smith' },
            { value: 'bob-wilson', label: 'Bob Wilson' },
        ],
    },
    {
        type: 'date',
        field: 'dateFrom',
        label: 'From Date',
    },
    {
        type: 'date',
        field: 'dateTo',
        label: 'To Date',
    },
];

// Sample data for standalone TurnerDataGrid
const sampleData = [
    {
        id: 1,
        propertyName: 'Luxury Villa Downtown',
        agent: 'John Doe',
        propertyType: 'Residential',
        price: 850000,
        status: 'Active',
        lastUpdated: '2024-11-01',
    },
    {
        id: 2,
        propertyName: 'Commercial Office Space',
        agent: 'Jane Smith',
        propertyType: 'Commercial',
        price: 1200000,
        status: 'Pending',
        lastUpdated: '2024-10-28',
    },
    {
        id: 3,
        propertyName: 'Suburban Family Home',
        agent: 'Bob Wilson',
        propertyType: 'Residential',
        price: 450000,
        status: 'Active',
        lastUpdated: '2024-10-30',
    },
];

const TurnerDataGridExamples = () => {
    // Handlers for CustomTableRoute
    const handleRowSelect = (selectedRows, selectionModel) => {
        console.log('Selected rows:', selectedRows);
        console.log('Selection model:', selectionModel);
    };

    const handleDataFetch = (data, meta) => {
        console.log('Data fetched:', data);
        console.log('Meta info:', meta);
    };

    const transformData = (rawData) => {
        // Example data transformation
        return rawData.map(item => ({
            ...item,
            displayName: `${item.propertyName} (${item.agent})`,
        }));
    };

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
                TurnerDataGrid Examples
            </Typography>

            {/* Example 1: CustomTableRoute with server-side data */}
            <Box sx={{ mb: 6 }}>
                <Typography variant="h5" gutterBottom>
                    Example 1: CustomTableRoute with API Integration
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    This example shows the CustomTableRoute component with URL-based state management,
                    server-side pagination, and automatic data fetching.
                </Typography>

                <CustomTableRoute
                    url="/api/properties" // Your API endpoint
                    columns={propertyColumns}
                    actions={propertyActions}
                    is_edit={true}
                    is_delete={true}
                    toolBarActions={propertyToolbarActions}
                    prefix="properties"
                    defaults={{
                        search: '',
                        page: 0,
                        pageSize: 25,
                        sortBy: 'lastUpdated',
                        sortOrder: 'desc',
                        propertyType: '',
                        status: '',
                        agent: '',
                    }}
                    paginationMode="server"
                    onRowSelect={handleRowSelect}
                    onDataFetch={handleDataFetch}
                    transformData={transformData}
                    sx={{ height: 600 }}
                />
            </Box>

            {/* Example 2: Standalone TurnerDataGrid */}
            <Box sx={{ mb: 6 }}>
                <Typography variant="h5" gutterBottom>
                    Example 2: Standalone TurnerDataGrid with Client-side Data
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    This example shows the TurnerDataGrid component used standalone with client-side data,
                    including search, filters, and custom actions.
                </Typography>

                <TurnerDataGrid
                    columns={propertyColumns}
                    rows={sampleData}
                    is_edit={true}
                    is_delete={true}
                    actions={propertyActions}
                    toolBarActions={propertyToolbarActions.slice(0, 3)} // Limit toolbar actions
                    paginationMode="client"
                    onSearch={(searchValue) => console.log('Search:', searchValue)}
                    onSort={(sortModel) => console.log('Sort:', sortModel)}
                    onFilter={(filterModel) => console.log('Filter:', filterModel)}
                    onRefresh={() => console.log('Refresh clicked')}
                    onDownload={() => console.log('Download clicked')}
                    checkboxSelection={true}
                    onSelectionModelChange={(selectionModel) =>
                        console.log('Selection changed:', selectionModel)
                    }
                    sx={{ height: 500 }}
                />
            </Box>

            {/* Example 3: Minimal configuration */}
            <Box sx={{ mb: 6 }}>
                <Typography variant="h5" gutterBottom>
                    Example 3: Minimal Configuration
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    This example shows the minimum required props to get a working table.
                </Typography>

                <TurnerDataGrid
                    columns={[
                        { field: 'id', headerName: 'ID', width: 80 },
                        { field: 'propertyName', headerName: 'Property', flex: 1 },
                        { field: 'price', headerName: 'Price', width: 130 },
                    ]}
                    rows={sampleData}
                    hideToolbar={false}
                    checkboxSelection={false}
                    sx={{ height: 400 }}
                />
            </Box>

            {/* Usage Instructions */}
            <Box sx={{ mt: 6, p: 3, bgcolor: 'grey.50', borderRadius: 2 }}>
                <Typography variant="h6" gutterBottom>
                    Usage Instructions
                </Typography>
                <Typography variant="body2" component="div">
                    <strong>CustomTableRoute:</strong> Use this when you want full URL-based state management
                    and automatic API integration. Perfect for list pages that need to maintain state across
                    page refreshes and support deep linking.
                    <br /><br />
                    <strong>TurnerDataGrid:</strong> Use this when you need more control over the data flow
                    or when working with client-side data. Ideal for embedded tables, dashboards, or when
                    you have custom data fetching logic.
                    <br /><br />
                    <strong>Both components support:</strong>
                    <ul>
                        <li>Debounced search (500ms delay)</li>
                        <li>Dynamic filters with date pickers</li>
                        <li>Custom actions with icons</li>
                        <li>Optimistic updates with React Query</li>
                        <li>CSV export functionality</li>
                        <li>Responsive design</li>
                        <li>Accessibility features</li>
                    </ul>
                </Typography>
            </Box>
        </Box>
    );
};

export default TurnerDataGridExamples;