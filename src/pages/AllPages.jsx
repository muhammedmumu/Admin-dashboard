import React from 'react';
import {
  Typography,
  Box,
  Paper,
  Button,
  Chip,
  Stack,
  LinearProgress,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import {
  InsightsOutlined as InsightsOutlinedIcon,
  TaskAltOutlined as TaskAltOutlinedIcon,
  TrendingUpOutlined as TrendingUpOutlinedIcon,
} from '@mui/icons-material';

const createDashboardPage = ({
  title,
  description,
  accent = '#31572c',
  stats = [],
  items = [],
  actions = [],
}) => {
  return function DashboardPage() {
    const theme = useTheme();

    return (
      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 3 },
            borderRadius: 3,
            color: '#fff',
            background: `linear-gradient(135deg, ${accent} 0%, ${theme.palette.primary.dark} 100%)`,
          }}
        >
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={2}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', md: 'center' }}
          >
            <Box sx={{ maxWidth: 760 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {title}
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.84)' }}>
                {description}
              </Typography>
            </Box>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <Button
                variant="contained"
                sx={{
                  bgcolor: '#fff',
                  color: accent,
                  fontWeight: 700,
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.92)' },
                }}
              >
                Open Workspace
              </Button>
              <Button
                variant="outlined"
                sx={{
                  borderColor: 'rgba(255,255,255,0.35)',
                  color: '#fff',
                }}
              >
                View Details
              </Button>
            </Stack>
          </Stack>
        </Paper>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', xl: 'repeat(4, 1fr)' },
            gap: 2,
          }}
        >
          {stats.map((stat) => (
            <Paper
              key={stat.label}
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                backgroundColor: 'background.paper',
              }}
            >
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                {stat.label}
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: accent, mb: 0.5 }}>
                {stat.value}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {stat.helper}
              </Typography>
            </Paper>
          ))}
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1.55fr 1fr' },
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
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
              Live Overview
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
              Key items already arranged inside your shared dashboard layout
            </Typography>

            <Stack spacing={2}>
              {items.map((item) => (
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
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={1.5}
                    justifyContent="space-between"
                    alignItems={{ xs: 'flex-start', sm: 'center' }}
                    sx={{ mb: 1 }}
                  >
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        {item.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {item.detail}
                      </Typography>
                    </Box>
                    <Chip label={item.status} size="small" color={item.color || 'default'} />
                  </Stack>

                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Progress
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {item.progress}%
                    </Typography>
                  </Stack>

                  <LinearProgress
                    variant="determinate"
                    value={item.progress}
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
                Focus Areas
              </Typography>
              <Stack spacing={1.5}>
                {actions.map((action, index) => (
                  <Box
                    key={action}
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
                        bgcolor: `${accent}18`,
                        color: accent,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {index + 1}
                    </Box>
                    <Typography variant="body2">{action}</Typography>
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
                Activity Stream
              </Typography>
              <Stack spacing={1.5}>
                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <InsightsOutlinedIcon sx={{ color: accent, mt: 0.3 }} fontSize="small" />
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      New insights were added to this workspace
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      Updated today
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <TaskAltOutlinedIcon sx={{ color: theme.palette.success.main, mt: 0.3 }} fontSize="small" />
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Team review completed for the latest section
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      Shared with the dashboard team
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <TrendingUpOutlinedIcon sx={{ color: theme.palette.primary.main, mt: 0.3 }} fontSize="small" />
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Performance trend is moving in the right direction
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      Based on the latest reporting window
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
};

export const ORAHomePage = createDashboardPage({
  title: 'ORA Home',
  description: 'Monitor reputation health, property sentiment, and response trends from one place.',
  accent: '#264653',
  stats: [
    { label: 'Brand Score', value: '89', helper: 'Up 4 points this month' },
    { label: 'Active Mentions', value: '214', helper: 'Across tracked channels' },
    { label: 'Open Responses', value: '16', helper: 'Need review today' },
    { label: 'Resolved', value: '92%', helper: 'Within SLA target' },
  ],
  items: [
    { name: 'Reputation Snapshot', detail: 'Cross-channel summary and rating pulse', status: 'Healthy', progress: 88, color: 'success' },
    { name: 'Resident Sentiment', detail: 'Positive trends from recent reviews', status: 'Improving', progress: 76, color: 'info' },
    { name: 'Escalation Queue', detail: 'High-priority reputation items', status: 'Watching', progress: 42, color: 'warning' },
  ],
  actions: [
    'Review unresolved mentions',
    'Check response-time breaches',
    'Share the weekly reputation digest',
  ],
});

export const ORAScorePage = createDashboardPage({
  title: 'ORA Score',
  description: 'Track score movement, contributing factors, and priority drivers across properties.',
  accent: '#1d3557',
  stats: [
    { label: 'Current Score', value: '742', helper: 'Top quartile performance' },
    { label: 'Monthly Change', value: '+28', helper: 'Driven by service recovery' },
    { label: 'Properties Tracked', value: '48', helper: 'Across 6 active regions' },
    { label: 'Risk Flags', value: '5', helper: 'Require manager review' },
  ],
  items: [
    { name: 'Score Trendline', detail: 'Rolling 30-day performance change', status: 'Strong', progress: 84, color: 'success' },
    { name: 'Regional Comparison', detail: 'Benchmark against peer groups', status: 'Stable', progress: 68, color: 'info' },
    { name: 'Driver Analysis', detail: 'Top factors affecting score movement', status: 'Review', progress: 53, color: 'warning' },
  ],
  actions: [
    'Inspect low-scoring properties',
    'Compare current score against target',
    'Prepare executive score summary',
  ],
});

export const ReviewsPage = createDashboardPage({
  title: 'Reviews',
  description: 'Manage review flow, reply coverage, and platform-specific activity.',
  accent: '#7f5539',
  stats: [
    { label: 'New Reviews', value: '63', helper: 'Captured in the last 7 days' },
    { label: 'Avg Rating', value: '4.4', helper: 'Across all active platforms' },
    { label: 'Pending Replies', value: '11', helper: '5 need escalation' },
    { label: 'Reply Rate', value: '91%', helper: 'Above team target' },
  ],
  items: [
    { name: 'Google Reviews', detail: 'Largest review source this week', status: 'Active', progress: 82, color: 'success' },
    { name: 'App Store Feedback', detail: 'Lower sentiment than average', status: 'Monitor', progress: 49, color: 'warning' },
    { name: 'Recovery Queue', detail: 'Negative reviews awaiting response', status: 'Priority', progress: 34, color: 'error' },
  ],
  actions: [
    'Reply to high-risk negative reviews',
    'Tag recurring service issues',
    'Export unresolved feedback list',
  ],
});

export const ReviewInsightsPage = createDashboardPage({
  title: 'Review Insights',
  description: 'Break down feedback themes, recurring pain points, and opportunity areas.',
  accent: '#5a189a',
  stats: [
    { label: 'Top Themes', value: '18', helper: 'Automatically clustered topics' },
    { label: 'Positive Themes', value: '72%', helper: 'Service and amenities lead' },
    { label: 'Negative Themes', value: '21%', helper: 'Mostly response-time related' },
    { label: 'New Signals', value: '7', helper: 'Detected this week' },
  ],
  items: [
    { name: 'Sentiment Breakdown', detail: 'Positive, neutral, and negative distribution', status: 'Current', progress: 79, color: 'info' },
    { name: 'Issue Clusters', detail: 'Grouped complaints by topic', status: 'Actionable', progress: 67, color: 'success' },
    { name: 'Emerging Trends', detail: 'New feedback pattern to watch', status: 'New', progress: 38, color: 'warning' },
  ],
  actions: [
    'Review top negative themes',
    'Share insight summary with operations',
    'Open drilldown for trending complaints',
  ],
});

export const ReportsPage = createDashboardPage({
  title: 'Reports',
  description: 'Build scheduled reports, monitor delivery, and review latest dashboards.',
  accent: '#0f766e',
  stats: [
    { label: 'Scheduled Reports', value: '24', helper: 'Daily, weekly, and monthly' },
    { label: 'Delivered', value: '98%', helper: 'On-time delivery success' },
    { label: 'Custom Views', value: '13', helper: 'Saved for teams and leaders' },
    { label: 'Exports', value: '147', helper: 'Generated this month' },
  ],
  items: [
    { name: 'Leadership Pack', detail: 'Executive KPI summary delivery', status: 'Ready', progress: 90, color: 'success' },
    { name: 'Regional Dashboard', detail: 'Scheduled Monday distribution', status: 'Queued', progress: 63, color: 'info' },
    { name: 'Exception Report', detail: 'Requires new filter logic', status: 'Draft', progress: 28, color: 'warning' },
  ],
  actions: [
    'Review failed deliveries',
    'Refresh this week report pack',
    'Create a new custom summary',
  ],
});

export const KeywordsPage = createDashboardPage({
  title: 'Keywords',
  description: 'Track keyword visibility, important phrases, and brand-related search signals.',
  accent: '#bc6c25',
  stats: [
    { label: 'Tracked Keywords', value: '164', helper: 'Across branded and local terms' },
    { label: 'Rising Terms', value: '29', helper: 'In the last 14 days' },
    { label: 'At-Risk Keywords', value: '12', helper: 'Need optimization attention' },
    { label: 'Visibility', value: '78%', helper: 'Improved from last cycle' },
  ],
  items: [
    { name: 'Brand Terms', detail: 'Core visibility performance', status: 'Strong', progress: 81, color: 'success' },
    { name: 'Local Search Terms', detail: 'Region-specific ranking activity', status: 'Steady', progress: 65, color: 'info' },
    { name: 'Opportunity Terms', detail: 'Phrases with upside potential', status: 'Explore', progress: 44, color: 'warning' },
  ],
  actions: [
    'Audit low-performing terms',
    'Review top search movers',
    'Share keyword changes with content team',
  ],
});

export const TemplatesPage = createDashboardPage({
  title: 'Templates',
  description: 'Organize reusable templates for surveys, responses, and content workflows.',
  accent: '#4f772d',
  stats: [
    { label: 'Active Templates', value: '31', helper: 'Used across multiple teams' },
    { label: 'Recently Updated', value: '8', helper: 'Edited in the last 7 days' },
    { label: 'Most Used', value: 'Follow-up Survey', helper: 'Shared in 14 workflows' },
    { label: 'Drafts', value: '5', helper: 'Pending approval' },
  ],
  items: [
    { name: 'Survey Templates', detail: 'Reusable audience-ready structures', status: 'Available', progress: 87, color: 'success' },
    { name: 'Reply Templates', detail: 'Response messaging and tone guides', status: 'Synced', progress: 74, color: 'info' },
    { name: 'Approval Queue', detail: 'New templates waiting for signoff', status: 'Pending', progress: 39, color: 'warning' },
  ],
  actions: [
    'Create a new template',
    'Archive outdated versions',
    'Review pending approvals',
  ],
});

export const LearningCenterPage = createDashboardPage({
  title: 'Learning Center',
  description: 'Keep guides, playbooks, and team learning resources easy to access.',
  accent: '#386641',
  stats: [
    { label: 'Published Guides', value: '56', helper: 'Role-based learning resources' },
    { label: 'Completion Rate', value: '83%', helper: 'Across enabled lessons' },
    { label: 'New Modules', value: '4', helper: 'Added this month' },
    { label: 'Bookmarks', value: '19', helper: 'Frequently reused references' },
  ],
  items: [
    { name: 'Onboarding Path', detail: 'Core training for new team members', status: 'Popular', progress: 77, color: 'success' },
    { name: 'Best Practices', detail: 'Updated response and analytics guidance', status: 'Current', progress: 69, color: 'info' },
    { name: 'Certification Track', detail: 'Advanced learning modules', status: 'Growing', progress: 46, color: 'warning' },
  ],
  actions: [
    'Open the newest training module',
    'Review completion by team',
    'Publish the next learning checklist',
  ],
});

export const LayoutEditorPage = createDashboardPage({
  title: 'Layout Editor',
  description: 'Arrange modules, tune page structure, and shape the user-facing dashboard experience.',
  accent: '#3a5a40',
  stats: [
    { label: 'Saved Layouts', value: '14', helper: 'For teams and reporting views' },
    { label: 'Draft Changes', value: '6', helper: 'Awaiting review or publish' },
    { label: 'Reusable Blocks', value: '22', helper: 'Cards, widgets, and panels' },
    { label: 'Publish Rate', value: '95%', helper: 'Successful layout releases' },
  ],
  items: [
    { name: 'Dashboard Canvas', detail: 'Current arrangement of layout blocks', status: 'Editable', progress: 71, color: 'info' },
    { name: 'Widget Library', detail: 'Reusable panel collection', status: 'Ready', progress: 86, color: 'success' },
    { name: 'Draft Preview', detail: 'Latest unpublished adjustments', status: 'Draft', progress: 41, color: 'warning' },
  ],
  actions: [
    'Edit current workspace layout',
    'Review recent draft changes',
    'Publish approved layout updates',
  ],
});

export const SocialPage = createDashboardPage({
  title: 'Social',
  description: 'Track channel activity, campaign engagement, and audience response in one view.',
  accent: '#1d4ed8',
  stats: [
    { label: 'Active Channels', value: '9', helper: 'Connected social profiles' },
    { label: 'Engagement Rate', value: '6.2%', helper: 'Across recent campaigns' },
    { label: 'Scheduled Posts', value: '18', helper: 'For the next 10 days' },
    { label: 'Mentions', value: '127', helper: 'Captured this week' },
  ],
  items: [
    { name: 'Campaign Calendar', detail: 'Upcoming scheduled social posts', status: 'On Track', progress: 82, color: 'success' },
    { name: 'Community Engagement', detail: 'Reply and interaction coverage', status: 'Active', progress: 61, color: 'info' },
    { name: 'Risk Mentions', detail: 'Posts needing moderation review', status: 'Watch', progress: 33, color: 'warning' },
  ],
  actions: [
    'Review upcoming post schedule',
    'Respond to flagged mentions',
    'Export weekly engagement summary',
  ],
});

export const ListingPage = createDashboardPage({
  title: 'Listing',
  description: 'Keep listing accuracy, directory sync status, and property visibility under control.',
  accent: '#6d597a',
  stats: [
    { label: 'Live Listings', value: '212', helper: 'Across directories and maps' },
    { label: 'Sync Health', value: '94%', helper: 'Most records are aligned' },
    { label: 'Conflicts', value: '9', helper: 'Address or hours mismatch' },
    { label: 'Updated Today', value: '26', helper: 'Recent listing changes' },
  ],
  items: [
    { name: 'Directory Coverage', detail: 'Presence across priority channels', status: 'Healthy', progress: 88, color: 'success' },
    { name: 'Data Consistency', detail: 'Name, address, phone match rate', status: 'Stable', progress: 73, color: 'info' },
    { name: 'Conflict Resolution', detail: 'Listings with mismatch signals', status: 'Needs Work', progress: 37, color: 'warning' },
  ],
  actions: [
    'Fix inconsistent listing data',
    'Review newly flagged conflicts',
    'Publish approved location updates',
  ],
});

export const EinsteinPage = createDashboardPage({
  title: 'Einstein',
  description: 'AI-assisted insights, recommendations, and workflow guidance for faster decisions.',
  accent: '#7b2cbf',
  stats: [
    { label: 'Generated Insights', value: '46', helper: 'This reporting cycle' },
    { label: 'Suggested Actions', value: '19', helper: 'High-confidence recommendations' },
    { label: 'Adoption Rate', value: '71%', helper: 'Teams using AI suggestions' },
    { label: 'Time Saved', value: '38h', helper: 'Estimated this month' },
  ],
  items: [
    { name: 'Insight Feed', detail: 'AI-generated observations and trends', status: 'Live', progress: 84, color: 'success' },
    { name: 'Recommendations', detail: 'Prioritized next-best actions', status: 'Useful', progress: 66, color: 'info' },
    { name: 'Model Review', detail: 'Feedback loop for suggestion quality', status: 'Ongoing', progress: 48, color: 'warning' },
  ],
  actions: [
    'Review latest AI recommendations',
    'Validate high-impact suggestions',
    'Share accepted actions with the team',
  ],
});

export const CustomSurveysPage = createDashboardPage({
  title: 'Custom Surveys',
  description: 'Build tailored survey flows for specific audiences, campaigns, and research goals.',
  accent: '#9a3412',
  stats: [
    { label: 'Custom Builds', value: '17', helper: 'Live or recently edited' },
    { label: 'Branches', value: '42', helper: 'Conditional logic paths in use' },
    { label: 'Audience Sets', value: '11', helper: 'Targeting rules configured' },
    { label: 'Completion Rate', value: '69%', helper: 'Across custom journeys' },
  ],
  items: [
    { name: 'Audience Logic', detail: 'Branching and conditional targeting', status: 'Configured', progress: 74, color: 'info' },
    { name: 'Question Flow', detail: 'Custom form structure and ordering', status: 'Ready', progress: 81, color: 'success' },
    { name: 'Testing Queue', detail: 'Scenarios pending validation', status: 'Pending', progress: 43, color: 'warning' },
  ],
  actions: [
    'Build a new custom survey flow',
    'Test branching logic',
    'Review completion drop-off points',
  ],
});

export const HealthCheckPage = () => {
  const theme = useTheme();
  const [status, setStatus] = React.useState('checking');
  const [lastChecked, setLastChecked] = React.useState(new Date());

  React.useEffect(() => {
    const checkHealth = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setStatus('healthy');
        setLastChecked(new Date());
      } catch {
        setStatus('unhealthy');
      }
    };

    checkHealth();
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = () => {
    switch (status) {
      case 'healthy': return theme.palette.success.main;
      case 'unhealthy': return theme.palette.error.main;
      default: return theme.palette.warning.main;
    }
  };

  return (
    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 3,
          background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
          color: '#fff',
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          System Health Check
        </Typography>
        <Typography sx={{ color: 'rgba(255,255,255,0.84)' }}>
          Monitor runtime stability, environment status, and overall application readiness.
        </Typography>
      </Paper>

      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 2,
            mb: 3,
            p: 2,
            borderRadius: 2,
            backgroundColor: theme.palette.action.hover,
          }}
        >
          <Box
            sx={{
              width: 20,
              height: 20,
              borderRadius: '50%',
              backgroundColor: getStatusColor(),
              animation: status === 'checking' ? 'pulse 1.5s infinite' : 'none',
              '@keyframes pulse': {
                '0%': { opacity: 1 },
                '50%': { opacity: 0.5 },
                '100%': { opacity: 1 },
              },
            }}
          />
          <Typography variant="h6" sx={{ color: getStatusColor(), fontWeight: 600, textTransform: 'capitalize' }}>
            System Status: {status}
          </Typography>
        </Box>

        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
          Last checked: {lastChecked.toLocaleString()}
        </Typography>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
          <Paper elevation={0} sx={{ p: 2, borderRadius: 2, bgcolor: 'background.default' }}>
            <Typography variant="body2" color="text.secondary">Application</Typography>
            <Typography variant="body1" fontWeight={600}>Dashboard v1.0.0</Typography>
          </Paper>
          <Paper elevation={0} sx={{ p: 2, borderRadius: 2, bgcolor: 'background.default' }}>
            <Typography variant="body2" color="text.secondary">Environment</Typography>
            <Typography variant="body1" fontWeight={600}>Development</Typography>
          </Paper>
          <Paper elevation={0} sx={{ p: 2, borderRadius: 2, bgcolor: 'background.default' }}>
            <Typography variant="body2" color="text.secondary">Build Time</Typography>
            <Typography variant="body1" fontWeight={600}>{new Date().toLocaleDateString()}</Typography>
          </Paper>
          <Paper elevation={0} sx={{ p: 2, borderRadius: 2, bgcolor: 'background.default' }}>
            <Typography variant="body2" color="text.secondary">Runtime</Typography>
            <Typography variant="body1" fontWeight={600}>React {React.version}</Typography>
          </Paper>
        </Box>
      </Paper>
    </Box>
  );
};
