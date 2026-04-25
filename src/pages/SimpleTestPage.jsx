import React from 'react';
import { Typography, Box, Paper } from '@mui/material';

const TestPage = () => {
    return (
        <Paper sx={{ p: 3, m: 2 }}>
            <Typography variant="h4" gutterBottom>
                🟢 Test Page - App is Working!
            </Typography>
            <Typography variant="body1">
                If you can see this page, the React app is running correctly.
            </Typography>
            <Box sx={{ mt: 2 }}>
                <Typography variant="h6" color="primary">
                    Current Status: ✅ Application Running
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Server: http://localhost:5176
                </Typography>
            </Box>
        </Paper>
    );
};

export default TestPage;