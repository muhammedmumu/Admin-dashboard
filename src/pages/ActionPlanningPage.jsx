import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Stack,
  Chip,
} from '@mui/material';

const plans = [
  { title: 'Improve move-in onboarding', owner: 'CX Team', status: 'In Progress', priority: 'High' },
  { title: 'Reduce maintenance response complaints', owner: 'Ops Team', status: 'Planned', priority: 'High' },
  { title: 'Refresh resident communication flow', owner: 'Marketing', status: 'Review', priority: 'Medium' },
];

const ActionPlanningPage = () => {
  return (
    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 3,
          background: 'linear-gradient(135deg, #7f5539 0%, #b08968 100%)',
          color: '#fff',
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Action Planning Tool
        </Typography>
        <Typography sx={{ color: 'rgba(255,255,255,0.84)' }}>
          Turn survey and feedback insights into trackable initiatives for teams and property managers.
        </Typography>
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
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
          Current Action Plans
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
          Each section now has content inside the existing main layout instead of a blank placeholder.
        </Typography>

        <Stack spacing={2}>
          {plans.map((plan) => (
            <Paper
              key={plan.title}
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 2.5,
                border: '1px solid',
                borderColor: 'divider',
                backgroundColor: 'background.default',
              }}
            >
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1.5}
                justifyContent="space-between"
                alignItems={{ xs: 'flex-start', sm: 'center' }}
              >
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    {plan.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Owner: {plan.owner}
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1}>
                  <Chip label={plan.priority} color={plan.priority === 'High' ? 'error' : 'warning'} size="small" />
                  <Chip label={plan.status} color={plan.status === 'In Progress' ? 'info' : 'default'} size="small" />
                </Stack>
              </Stack>
            </Paper>
          ))}
        </Stack>
      </Paper>
    </Box>
  );
};

export default ActionPlanningPage;
