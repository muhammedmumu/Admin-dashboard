import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Stack,
  LinearProgress,
} from '@mui/material';

const analyticsCards = [
  { label: 'Total Responses', value: '3,482', helper: 'Across all active surveys' },
  { label: 'Avg Completion', value: '76%', helper: 'Improved by 5% this month' },
  { label: 'Top Channel', value: 'Email', helper: 'Highest response source' },
  { label: 'Drop-Off Risk', value: '12%', helper: 'Needs question flow review' },
];

const analyticsBreakdown = [
  { name: 'Move-In Feedback', detail: 'Strong engagement and positive sentiment', progress: 84 },
  { name: 'Maintenance Satisfaction', detail: 'Good response volume, lower completion', progress: 68 },
  { name: 'Renewal Intent', detail: 'Scheduled survey readiness and audience matching', progress: 52 },
];

const SurveyAnalyticsPage = () => {
  return (
    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 3,
          background: 'linear-gradient(135deg, #1d3557 0%, #457b9d 100%)',
          color: '#fff',
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Survey Analytics
        </Typography>
        <Typography sx={{ color: 'rgba(255,255,255,0.84)' }}>
          Review response quality, conversion patterns, and survey performance trends in one workspace.
        </Typography>
      </Paper>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', xl: 'repeat(4, 1fr)' },
          gap: 2,
        }}
      >
        {analyticsCards.map((card) => (
          <Paper
            key={card.label}
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
              {card.label}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#1d3557', mb: 0.5 }}>
              {card.value}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {card.helper}
            </Typography>
          </Paper>
        ))}
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
          Survey Performance Breakdown
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
          This uses the same shared layout style as the rest of your dashboard pages.
        </Typography>

        <Stack spacing={2}>
          {analyticsBreakdown.map((item) => (
            <Paper
              key={item.name}
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 2.5,
                border: '1px solid',
                borderColor: 'divider',
                backgroundColor: 'background.default',
              }}
            >
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                {item.name}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5 }}>
                {item.detail}
              </Typography>
              <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Readiness
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  {item.progress}%
                </Typography>
              </Stack>
              <LinearProgress variant="determinate" value={item.progress} sx={{ height: 8, borderRadius: 999 }} />
            </Paper>
          ))}
        </Stack>
      </Paper>
    </Box>
  );
};

export default SurveyAnalyticsPage;
