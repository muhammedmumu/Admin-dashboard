import React from 'react';
import { Typography, Box, Paper, Stack, Chip } from '@mui/material';
import KPIGrid from '../components/KPIGrid/KPIGrid.jsx';
import { ChartCard } from '../components/charts';
import PropertyLists from '../components/PropertyLists.jsx';
import ListingInsights from '../components/ListingInsights.jsx';
import RecentAgentRegistrations from '../components/RecentAgentRegistrations.jsx';
import PropertyTransactionsPage from '../components/PropertyTransactionsPage.jsx';

const HomePage = () => {
  const salesData = [
    { month: "Jan", sales: 4000, target: 3500 },
    { month: "Feb", sales: 3000, target: 3800 },
    { month: "Mar", sales: 5000, target: 4200 },
    { month: "Apr", sales: 4500, target: 4500 },
    { month: "May", sales: 6000, target: 5000 },
    { month: "Jun", sales: 5500, target: 5200 },
  ];

  const formatCurrency = (value) => `$${value.toLocaleString()}`;

  return (
    <>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, md: 3 },
          borderRadius: 3,
          background: 'linear-gradient(135deg, #132a13 0%, #31572c 55%, #4f772d 100%)',
          color: '#FEFAE0',
          overflow: 'hidden',
        }}
      >
        <Stack
          direction={{ xs: 'column', lg: 'row' }}
          spacing={2}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', lg: 'center' }}
        >
          <Box sx={{ maxWidth: 760 }}>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
              Modern Real Estate Ops Dashboard
            </Typography>
            <Typography sx={{ color: 'rgba(254, 250, 224, 0.84)', mb: 2 }}>
              A stronger home screen for the project: KPI cards, live charts, listing activity, and a full
              transactions workspace that feels demo-ready.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
              <Chip label="Responsive layout" sx={{ bgcolor: 'rgba(254,250,224,0.12)', color: '#FEFAE0' }} />
              <Chip label="Interactive tables" sx={{ bgcolor: 'rgba(254,250,224,0.12)', color: '#FEFAE0' }} />
              <Chip label="Modal drilldown" sx={{ bgcolor: 'rgba(254,250,224,0.12)', color: '#FEFAE0' }} />
            </Stack>
          </Box>
        </Stack>
      </Paper>

      {/* Main Content Container - Responsive Layout */}
      <Box
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: {
            xs: "column", // Column layout on mobile/small screens
            lg: "row", // Row layout on large screens
          },
          gap: 3,
          mb: 2,
        }}
      >
        {/* Left Side - KPI Cards and Chart */}
        <Box sx={{ width: { xs: "100%", sm: "100%", lg: "50%" }, display: "flex", flexDirection: "column", gap: 3 }}>
          <KPIGrid />
          {/* Sales Trend Line Chart */}
          <Box>
            <ChartCard type="line" title="Sales vs Target" icon="TrendingUp" color="#1976d2" data={salesData} xAxisKey="month"
              series={[{ key: "sales", name: "Actual Sales", color: "#1976d2" }, { key: "target", name: "Target", color: "#ed6c02" },]}
              height={300} showLegend={true} formatValue={formatCurrency} variant="elevated" />
          </Box>
        </Box>

        {/* Right Side - Property Lists */}
        <Box
          sx={{
            width: {
              xs: "100%", // 100% width on mobile (extra small screens)
              sm: "100%", // 100% width on small screens
              lg: "50%",  // 50% width on large screens
            },
            display: "flex", flexDirection: "column", gap: 3, justifyContent: "space-between",
          }}
        >

          <Box
            sx={{
              display: "flex", flexDirection: {
                xs: "column", // Column layout on small screens
                sm: "column", // Column layout on small screens
                lg: "row",    // Row layout on large screens
              },
              width: "100%", gap: 2, justifyContent: "space-between",
            }}
          >
            {/* ... */}
          </Box>

          <PropertyLists />
          <ListingInsights />
        </Box>

        {/* Recent Agent Registrations */}
        <RecentAgentRegistrations />
      </Box>

      <Box sx={{ width: "100%" }}>
        <PropertyTransactionsPage
          compact
          title="Featured Transactions Showcase"
          subtitle="This shared module turns the home page into a more complete product demo with live filters, export, and modal details."
        />
      </Box>
    </>
  );
};

export default HomePage;
