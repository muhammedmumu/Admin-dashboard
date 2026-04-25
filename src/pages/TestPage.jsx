import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import TurnerDataGrid from '../components/TurnerDataGrid';

// Sample data for testing
const sampleColumns = [
    { field: 'id', headerName: 'ID', width: 80 },
    { field: 'name', headerName: 'Name', width: 200 },
    { field: 'email', headerName: 'Email', width: 250 },
    { field: 'status', headerName: 'Status', width: 120 },
];

const sampleRows = [
    { id: 1, name: 'John Doe', email: 'john@example.com', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'Inactive' },
    { id: 3, name: 'Bob Wilson', email: 'bob@example.com', status: 'Active' },
];

const sampleActions = [
    {
        label: 'View',
        onClick: (row) => alert(`Viewing: ${row.name}`),
    },
    {
        label: 'Edit',
        onClick: (row) => alert(`Editing: ${row.name}`),
    },
];

const TestPage = () => {
    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
                TurnerDataGrid Test Page
            </Typography>

            <Paper sx={{ p: 2, mb: 3 }}>
                <Typography variant="h6" gutterBottom>
                    Basic TurnerDataGrid Test
                </Typography>
                <Box sx={{ height: 400, width: '100%' }}>
                    <TurnerDataGrid
                        columns={sampleColumns}
                        rows={sampleRows}
                        is_edit={true}
                        is_delete={true}
                        actions={sampleActions}
                        onSearch={(search) => console.log('Search:', search)}
                        onSort={(sort) => console.log('Sort:', sort)}
                        checkboxSelection={true}
                        paginationMode="client"
                    />
                </Box>
            </Paper>
        </Box>
    );
};

export default TestPage;