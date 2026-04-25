import React from 'react';
import { Box, Paper, Stack, Typography } from '@mui/material';
import PropertyTransactionsPage from '../components/PropertyTransactionsPage.jsx';

const TransactionsMainPage = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, width: '100%' }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, md: 3 },
          borderRadius: 3,
          background: 'linear-gradient(135deg, #111827 0%, #1d4ed8 55%, #0f766e 100%)',
          color: '#fff',
        }}
      >
        <Stack spacing={1.5}>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Property Transactions Dashboard
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.84)', maxWidth: 760 }}>
            A polished showcase page with transaction filters, segment comparison, CSV export, and a row detail
            modal so the project feels like a complete working product.
          </Typography>
        </Stack>
      </Paper>

      <Box sx={{ width: '100%' }}>
        <PropertyTransactionsPage />
      </Box>
    </Box>
  );
};

export default TransactionsMainPage;
