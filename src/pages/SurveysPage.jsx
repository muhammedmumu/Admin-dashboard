import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Chip,
  Stack,
  LinearProgress,
} from '@mui/material';
import {
  Add as AddIcon,
  VisibilityOutlined as VisibilityOutlinedIcon,
  SendOutlined as SendOutlinedIcon,
  AssignmentTurnedInOutlined as AssignmentTurnedInOutlinedIcon,
} from '@mui/icons-material';

const summaryCards = [
  {
    label: 'Active Surveys',
    value: 12,
    helper: '3 scheduled for this week',
    color: '#31572c',
    bg: '#eef6ea',
  },
  {
    label: 'Responses',
    value: '1,284',
    helper: '+18.4% vs last month',
    color: '#1d4ed8',
    bg: '#eef4ff',
  },
  {
    label: 'Completion Rate',
    value: '74%',
    helper: 'Above target by 6%',
    color: '#b45309',
    bg: '#fff7ed',
  },
  {
    label: 'Needs Attention',
    value: 4,
    helper: 'Low engagement segments',
    color: '#b91c1c',
    bg: '#fef2f2',
  },
];

const surveys = [
  {
    name: 'Resident Move-In Feedback',
    status: 'Live',
    audience: 'New Residents',
    responses: 324,
    completion: 82,
  },
  {
    name: 'Community Amenities Pulse',
    status: 'Draft',
    audience: 'All Properties',
    responses: 0,
    completion: 0,
  },
  {
    name: 'Maintenance Satisfaction',
    status: 'Live',
    audience: 'Recent Service Requests',
    responses: 186,
    completion: 71,
  },
  {
    name: 'Renewal Intent Survey',
    status: 'Scheduled',
    audience: 'Lease Ending in 60 Days',
    responses: 0,
    completion: 0,
  },
];

const quickActions = [
  'Create a new survey template',
  'Review low-performing questions',
  'Export this week response summary',
  'Schedule next resident feedback pulse',
];

const getStatusColor = (status) => {
  switch (status) {
    case 'Live':
      return 'success';
    case 'Scheduled':
      return 'warning';
    default:
      return 'default';
  }
};

const SurveysPage = () => {
  return (
    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, md: 3 },
          borderRadius: 3,
          background: 'linear-gradient(135deg, #132a13 0%, #31572c 100%)',
          color: '#FEFAE0',
        }}
      >
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
        >
          <Box sx={{ maxWidth: 700 }}>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
              Survey Hub
            </Typography>
            <Typography sx={{ color: 'rgba(254, 250, 224, 0.85)' }}>
              Track active surveys, monitor response quality, and keep your feedback pipeline moving.
            </Typography>
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              sx={{
                bgcolor: '#DDA15E',
                color: '#132a13',
                fontWeight: 700,
                '&:hover': {
                  bgcolor: '#c88d49',
                },
              }}
            >
              New Survey
            </Button>
            <Button
              variant="outlined"
              startIcon={<VisibilityOutlinedIcon />}
              sx={{
                borderColor: 'rgba(254, 250, 224, 0.35)',
                color: '#FEFAE0',
              }}
            >
              View Templates
            </Button>
          </Stack>
        </Stack>
      </Paper>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            xl: 'repeat(4, 1fr)',
          },
          gap: 2,
        }}
      >
        {summaryCards.map((card) => (
          <Paper
            key={card.label}
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              backgroundColor: card.bg,
            }}
          >
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
              {card.label}
            </Typography>
            <Typography variant="h4" sx={{ color: card.color, fontWeight: 700, mb: 0.5 }}>
              {card.value}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {card.helper}
            </Typography>
          </Paper>
        ))}
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            lg: '1.6fr 1fr',
          },
          gap: 3,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Current Surveys
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Active drafts, live campaigns, and scheduled launches
              </Typography>
            </Box>
            <Button size="small">See all</Button>
          </Stack>

          <Stack spacing={2}>
            {surveys.map((survey) => (
              <Paper
                key={survey.name}
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 2.5,
                  backgroundColor: 'background.default',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Stack
                  direction={{ xs: 'column', md: 'row' }}
                  spacing={1.5}
                  justifyContent="space-between"
                  alignItems={{ xs: 'flex-start', md: 'center' }}
                  sx={{ mb: 1.5 }}
                >
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      {survey.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Audience: {survey.audience}
                    </Typography>
                  </Box>
                  <Chip label={survey.status} color={getStatusColor(survey.status)} size="small" />
                </Stack>

                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={2}
                  justifyContent="space-between"
                  sx={{ mb: 1 }}
                >
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Responses: <Box component="span" sx={{ color: 'text.primary', fontWeight: 700 }}>{survey.responses}</Box>
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Completion: <Box component="span" sx={{ color: 'text.primary', fontWeight: 700 }}>{survey.completion}%</Box>
                  </Typography>
                </Stack>

                <LinearProgress
                  variant="determinate"
                  value={survey.completion}
                  sx={{
                    height: 8,
                    borderRadius: 999,
                    backgroundColor: 'rgba(0,0,0,0.08)',
                  }}
                />
              </Paper>
            ))}
          </Stack>
        </Paper>

        <Stack spacing={3}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Quick Actions
            </Typography>
            <Stack spacing={1.25}>
              {quickActions.map((item, index) => (
                <Box
                  key={item}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    p: 1.5,
                    borderRadius: 2,
                    backgroundColor: 'background.default',
                  }}
                >
                  <Box
                    sx={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      bgcolor: '#eef6ea',
                      color: '#31572c',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {index + 1}
                  </Box>
                  <Typography variant="body2">{item}</Typography>
                </Box>
              ))}
            </Stack>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Team Activity
            </Typography>
            <Stack spacing={1.5}>
              <Box sx={{ display: 'flex', gap: 1.5 }}>
                <SendOutlinedIcon sx={{ color: '#1d4ed8', mt: 0.3 }} fontSize="small" />
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Customer Experience Team launched Maintenance Satisfaction
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    2 hours ago
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 1.5 }}>
                <AssignmentTurnedInOutlinedIcon sx={{ color: '#31572c', mt: 0.3 }} fontSize="small" />
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Resident Move-In Feedback crossed 80% completion
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    Today, 09:40 AM
                  </Typography>
                </Box>
              </Box>
            </Stack>
          </Paper>
        </Stack>
      </Box>
    </Box>
  );
};

export default SurveysPage;
