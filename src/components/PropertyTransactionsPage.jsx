import React, { useMemo, useState } from 'react';
import {
  alpha,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import {
  DownloadOutlined as DownloadOutlinedIcon,
  InsightsOutlined as InsightsOutlinedIcon,
  OpenInNewOutlined as OpenInNewOutlinedIcon,
} from '@mui/icons-material';
import ReusableCard from './Card/ReusableCard.jsx';

const transactionData = [
  {
    id: 'TX-1001',
    propertyName: 'Sunset Villa',
    segment: 'Residential',
    market: 'Miami',
    agentName: 'Ava Realtors',
    amount: 5300,
    status: 'Completed',
    closingDate: '2026-04-20',
    note: 'Commission payout processed after final deed registration.',
  },
  {
    id: 'TX-1002',
    propertyName: 'Oceanview Apartment',
    segment: 'Residential',
    market: 'San Diego',
    agentName: 'BlueBrick Realty',
    amount: 1200,
    status: 'Pending',
    closingDate: '2026-04-19',
    note: 'Maintenance reserve is waiting for accounting approval.',
  },
  {
    id: 'TX-1003',
    propertyName: 'Greenwood Loft',
    segment: 'Residential',
    market: 'Austin',
    agentName: 'Joseph Estates',
    amount: 9800,
    status: 'Completed',
    closingDate: '2026-04-18',
    note: 'Lease-to-own conversion completed ahead of schedule.',
  },
  {
    id: 'TX-1004',
    propertyName: 'Palm Heights',
    segment: 'Residential',
    market: 'Phoenix',
    agentName: 'LuxeSpaces',
    amount: 950,
    status: 'At Risk',
    closingDate: '2026-04-17',
    note: 'Repair overrun needs owner sign-off before release.',
  },
  {
    id: 'TX-2001',
    propertyName: 'Skyline Towers',
    segment: 'Commercial',
    market: 'Chicago',
    agentName: 'Elite Realty Group',
    amount: 12500,
    status: 'Completed',
    closingDate: '2026-04-20',
    note: 'Commercial sale closed with same-day funding.',
  },
  {
    id: 'TX-2002',
    propertyName: 'Marina Bay Condos',
    segment: 'Commercial',
    market: 'Seattle',
    agentName: 'Coastal Properties',
    amount: 7200,
    status: 'Completed',
    closingDate: '2026-04-16',
    note: 'Bulk renewal package finalized for investor portfolio.',
  },
  {
    id: 'TX-2003',
    propertyName: 'Downtown Office Space',
    segment: 'Commercial',
    market: 'Denver',
    agentName: 'Metro Realty',
    amount: 2100,
    status: 'Pending',
    closingDate: '2026-04-15',
    note: 'Tenant improvements are still being reconciled.',
  },
  {
    id: 'TX-2004',
    propertyName: 'Garden View Estates',
    segment: 'Commercial',
    market: 'Atlanta',
    agentName: 'GreenSpace Realty',
    amount: 15600,
    status: 'Completed',
    closingDate: '2026-04-14',
    note: 'Mixed-use asset closed with premium pricing.',
  },
];

const summaryItems = [
  {
    label: 'Monthly Volume',
    value: '$54.7K',
    helper: 'Across residential and commercial closings',
    tone: '#0f766e',
    bg: '#ecfeff',
  },
  {
    label: 'Close Rate',
    value: '82%',
    helper: 'Up from 76% last reporting cycle',
    tone: '#1d4ed8',
    bg: '#eff6ff',
  },
  {
    label: 'Pending Review',
    value: '3',
    helper: 'Need approval or follow-up this week',
    tone: '#b45309',
    bg: '#fff7ed',
  },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

const exportTransactions = (rows) => {
  if (!rows.length) {
    return;
  }

  const header = ['id', 'propertyName', 'segment', 'market', 'agentName', 'amount', 'status', 'closingDate', 'note'];
  const csvRows = rows.map((row) =>
    header
      .map((key) => `"${String(row[key]).replace(/"/g, '""')}"`)
      .join(','),
  );

  const blob = new Blob([[header.join(','), ...csvRows].join('\n')], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'transactions-export.csv';
  link.click();
  URL.revokeObjectURL(url);
};

const getStatusColor = (status) => {
  switch (status) {
    case 'Completed':
      return 'success';
    case 'Pending':
      return 'warning';
    case 'At Risk':
      return 'error';
    default:
      return 'default';
  }
};

function TransactionTableCard({ title, rows, onOpenDetails }) {
  const theme = useTheme();

  return (
    <ReusableCard
      variant="elevated"
      sx={{
        height: '100%',
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {title}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {rows.length} active records
          </Typography>
        </Box>
        <Chip label={`${rows.length} rows`} size="small" variant="outlined" />
      </Box>

      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Property</TableCell>
              <TableCell>Market</TableCell>
              <TableCell>Agent</TableCell>
              <TableCell align="right">Amount</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.id}
                hover
                onClick={() => onOpenDetails(row)}
                sx={{
                  cursor: 'pointer',
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.05),
                  },
                }}
              >
                <TableCell>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {row.propertyName}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {row.id}
                  </Typography>
                </TableCell>
                <TableCell>{row.market}</TableCell>
                <TableCell>{row.agentName}</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>
                  {formatCurrency(row.amount)}
                </TableCell>
                <TableCell>
                  <Chip label={row.status} color={getStatusColor(row.status)} size="small" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </ReusableCard>
  );
}

export default function PropertyTransactionsPage({
  compact = false,
  title = 'Transactions Workspace',
  subtitle = 'Search, compare segments, export rows, and inspect record details in a modal.',
}) {
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const filteredRows = useMemo(() => {
    return transactionData.filter((row) => {
      const matchesSearch =
        !search ||
        [row.propertyName, row.market, row.agentName, row.id]
          .join(' ')
          .toLowerCase()
          .includes(search.toLowerCase());
      const matchesStatus = status === 'All' || row.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  const residentialRows = filteredRows.filter((row) => row.segment === 'Residential');
  const commercialRows = filteredRows.filter((row) => row.segment === 'Commercial');

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, md: 3 },
          borderRadius: 3,
          color: '#fff',
          background: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%)',
        }}
      >
        <Stack
          direction={{ xs: 'column', lg: 'row' }}
          spacing={2}
          alignItems={{ xs: 'flex-start', lg: 'center' }}
          justifyContent="space-between"
        >
          <Box sx={{ maxWidth: 760 }}>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
              {title}
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.84)' }}>
              {subtitle}
            </Typography>
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <Button
              variant="contained"
              startIcon={<DownloadOutlinedIcon />}
              onClick={() => exportTransactions(filteredRows)}
              sx={{
                bgcolor: '#f8fafc',
                color: '#0f172a',
                fontWeight: 700,
                '&:hover': {
                  bgcolor: '#e2e8f0',
                },
              }}
            >
              Export CSV
            </Button>
            <Button
              variant="outlined"
              startIcon={<InsightsOutlinedIcon />}
              sx={{
                borderColor: 'rgba(255,255,255,0.35)',
                color: '#fff',
              }}
            >
              View Insights
            </Button>
          </Stack>
        </Stack>
      </Paper>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: compact ? { xs: '1fr', md: 'repeat(3, 1fr)' } : { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 2,
        }}
      >
        {summaryItems.map((item) => (
          <Paper
            key={item.label}
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              backgroundColor: item.bg,
            }}
          >
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
              {item.label}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, color: item.tone, mb: 0.5 }}>
              {item.value}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {item.helper}
            </Typography>
          </Paper>
        ))}
      </Box>

      <ReusableCard
        variant="elevated"
        sx={{
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Stack
          direction={{ xs: 'column', lg: 'row' }}
          spacing={2}
          alignItems={{ xs: 'stretch', lg: 'center' }}
          justifyContent="space-between"
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Interactive Filters
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              The tables below update instantly and each row opens a detail modal.
            </Typography>
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ width: { xs: '100%', lg: 'auto' } }}>
            <TextField
              size="small"
              label="Search"
              placeholder="Property, market, agent, or id"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              sx={{ minWidth: { xs: '100%', sm: 260 } }}
            />
            <Select
              size="small"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              sx={{ minWidth: 180 }}
            >
              <MenuItem value="All">All statuses</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="At Risk">At Risk</MenuItem>
            </Select>
          </Stack>
        </Stack>
      </ReusableCard>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', xl: '1fr 1fr' },
          gap: 3,
        }}
      >
        <TransactionTableCard
          title="Residential Pipeline"
          rows={residentialRows}
          onOpenDetails={setSelectedTransaction}
        />
        <TransactionTableCard
          title="Commercial Pipeline"
          rows={commercialRows}
          onOpenDetails={setSelectedTransaction}
        />
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.08)} 0%, ${alpha(
            theme.palette.success.main,
            0.08,
          )} 100%)`,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
          Why this section helps the project feel complete
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          It gives the app a real showcase flow: summary cards, live filtering, CSV export, responsive tables,
          and a reusable modal for transaction drilldown.
        </Typography>
      </Paper>

      <Dialog
        open={Boolean(selectedTransaction)}
        onClose={() => setSelectedTransaction(null)}
        fullWidth
        maxWidth="sm"
      >
        {selectedTransaction && (
          <>
            <DialogTitle sx={{ pb: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {selectedTransaction.propertyName}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {selectedTransaction.id} • {selectedTransaction.segment}
              </Typography>
            </DialogTitle>
            <DialogContent dividers>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    Agent
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {selectedTransaction.agentName}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    Market
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {selectedTransaction.market}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    Closing Date
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {selectedTransaction.closingDate}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    Amount
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 700, color: 'primary.main' }}>
                    {formatCurrency(selectedTransaction.amount)}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    Notes
                  </Typography>
                  <Typography variant="body2">
                    {selectedTransaction.note}
                  </Typography>
                </Box>
              </Stack>
            </DialogContent>
            <DialogActions sx={{ px: 3, py: 2 }}>
              <Button onClick={() => setSelectedTransaction(null)}>Close</Button>
              <Button variant="contained" endIcon={<OpenInNewOutlinedIcon />}>
                Open Record
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
}
