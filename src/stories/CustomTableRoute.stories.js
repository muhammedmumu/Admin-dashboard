import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { rest } from 'msw';
import CustomTableRoute from '../components/CustomTableRoute';

// Create a theme
const theme = createTheme();

// Create a query client
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: false,
            staleTime: 0,
        },
    },
});

// Wrapper component for Storybook
const StorybookWrapper = ({ children }) => (
    <QueryClientProvider client={queryClient}>
        <BrowserRouter>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
                <ThemeProvider theme={theme}>
                    <CssBaseline />
                    {children}
                </ThemeProvider>
            </LocalizationProvider>
        </BrowserRouter>
    </QueryClientProvider>
);

// Mock data
const generateMockData = (page = 0, limit = 25, search = '') => {
    const allData = Array.from({ length: 100 }, (_, index) => ({
        id: index + 1,
        propertyName: `Property ${index + 1}`,
        agent: ['John Doe', 'Jane Smith', 'Bob Wilson', 'Alice Johnson', 'Mike Chen'][index % 5],
        propertyType: index % 3 === 0 ? 'Commercial' : 'Residential',
        price: 200000 + (index * 50000),
        status: ['Active', 'Pending', 'Sold'][index % 3],
        lastUpdated: new Date(2024, 9, (index % 30) + 1).toISOString().split('T')[0],
    }));

    // Apply search filter
    let filteredData = allData;
    if (search) {
        filteredData = allData.filter(item =>
            item.propertyName.toLowerCase().includes(search.toLowerCase()) ||
            item.agent.toLowerCase().includes(search.toLowerCase())
        );
    }

    // Apply pagination
    const startIndex = page * limit;
    const endIndex = startIndex + limit;
    const paginatedData = filteredData.slice(startIndex, endIndex);

    return {
        data: paginatedData,
        total: filteredData.length,
        currentPage: page,
        totalPages: Math.ceil(filteredData.length / limit),
    };
};

// MSW handlers for mocking API
const handlers = [
    rest.get('/api/properties', (req, res, ctx) => {
        const page = parseInt(req.url.searchParams.get('page') || '0');
        const limit = parseInt(req.url.searchParams.get('limit') || '25');
        const search = req.url.searchParams.get('search') || '';

        return res(
            ctx.delay(500), // Simulate network delay
            ctx.json(generateMockData(page, limit, search))
        );
    }),

    rest.delete('/api/properties/:id', (req, res, ctx) => {
        const { id } = req.params;
        return res(
            ctx.delay(300),
            ctx.json({ success: true, id })
        );
    }),

    rest.put('/api/properties/:id', (req, res, ctx) => {
        const { id } = req.params;
        return res(
            ctx.delay(300),
            ctx.json({ success: true, id, ...req.body })
        );
    }),
];

// Sample columns
const columns = [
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
    },
    {
        field: 'propertyType',
        headerName: 'Type',
        width: 120,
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
    },
    {
        field: 'lastUpdated',
        headerName: 'Last Updated',
        width: 150,
        type: 'date',
    },
];

// Sample actions
const actions = [
    {
        label: 'View Details',
        onClick: (row) => console.log('View details for:', row),
    },
    {
        label: 'Duplicate',
        onClick: (row) => console.log('Duplicate property:', row),
    },
];

// Sample toolbar actions
const toolBarActions = [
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
        type: 'date',
        field: 'dateFrom',
        label: 'From Date',
    },
];

export default {
    title: 'Components/CustomTableRoute',
    component: CustomTableRoute,
    decorators: [
        (Story) => (
            <StorybookWrapper>
                <div style={{ height: '700px', width: '100%' }}>
                    <Story />
                </div>
            </StorybookWrapper>
        ),
    ],
    parameters: {
        layout: 'fullscreen',
        msw: {
            handlers,
        },
    },
    argTypes: {
        url: {
            description: 'API endpoint URL for fetching data',
            control: { type: 'text' },
        },
        columns: {
            description: 'Column configuration for the data grid',
            control: { type: 'object' },
        },
        paginationMode: {
            description: 'Pagination mode - client or server',
            control: { type: 'radio' },
            options: ['client', 'server'],
        },
        is_edit: {
            description: 'Enable edit functionality',
            control: { type: 'boolean' },
        },
        is_delete: {
            description: 'Enable delete functionality',
            control: { type: 'boolean' },
        },
        enableSearch: {
            description: 'Enable search functionality',
            control: { type: 'boolean' },
        },
        enableFilters: {
            description: 'Enable filtering functionality',
            control: { type: 'boolean' },
        },
        checkboxSelection: {
            description: 'Enable row selection with checkboxes',
            control: { type: 'boolean' },
        },
    },
};

// Basic story
export const Basic = {
    args: {
        url: '/api/properties',
        columns,
        paginationMode: 'server',
        is_edit: false,
        is_delete: false,
        enableSearch: true,
        enableFilters: true,
        checkboxSelection: true,
    },
};

// With Actions story
export const WithActions = {
    args: {
        url: '/api/properties',
        columns,
        actions,
        is_edit: true,
        is_delete: true,
        toolBarActions,
        paginationMode: 'server',
        enableSearch: true,
        enableFilters: true,
        checkboxSelection: true,
        onRowSelect: (selectedRows, selectionModel) => {
            console.log('Selected rows:', selectedRows);
        },
    },
};

// Custom Defaults story
export const CustomDefaults = {
    args: {
        url: '/api/properties',
        columns,
        actions,
        is_edit: true,
        is_delete: true,
        toolBarActions,
        prefix: 'custom_properties',
        defaults: {
            search: 'Property 1',
            page: 0,
            pageSize: 10,
            sortBy: 'price',
            sortOrder: 'desc',
            propertyType: 'residential',
            status: 'active',
        },
        paginationMode: 'server',
        enableSearch: true,
        enableFilters: true,
        checkboxSelection: true,
    },
};

// Data Transformation story
export const WithDataTransformation = {
    args: {
        url: '/api/properties',
        columns: [
            ...columns,
            {
                field: 'displayName',
                headerName: 'Display Name',
                width: 200,
                flex: 1,
            },
        ],
        actions,
        is_edit: true,
        is_delete: true,
        toolBarActions,
        paginationMode: 'server',
        enableSearch: true,
        enableFilters: true,
        checkboxSelection: true,
        transformData: (data) => {
            return data.map(item => ({
                ...item,
                displayName: `${item.propertyName} - ${item.agent}`,
            }));
        },
    },
};

// Search Disabled story
export const SearchDisabled = {
    args: {
        url: '/api/properties',
        columns,
        actions,
        is_edit: true,
        is_delete: false,
        toolBarActions,
        paginationMode: 'server',
        enableSearch: false,
        enableFilters: true,
        checkboxSelection: true,
    },
};

// Filters Disabled story
export const FiltersDisabled = {
    args: {
        url: '/api/properties',
        columns,
        actions,
        is_edit: true,
        is_delete: true,
        paginationMode: 'server',
        enableSearch: true,
        enableFilters: false,
        checkboxSelection: true,
    },
};

// No Selection story
export const NoSelection = {
    args: {
        url: '/api/properties',
        columns,
        actions,
        is_edit: true,
        is_delete: true,
        toolBarActions,
        paginationMode: 'server',
        enableSearch: true,
        enableFilters: true,
        checkboxSelection: false,
    },
};