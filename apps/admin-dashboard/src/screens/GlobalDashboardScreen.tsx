import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
  Chip,
  Divider,
} from '@mui/material';
import { useAppSelector } from '../store';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import { formatPrice } from '@fooddash/shared';

import { DeliveryAnalyticsWidget } from '../components/DeliveryAnalyticsWidget';

export default function GlobalDashboardScreen() {
  const globalMetrics = useAppSelector((state) => state.admin.globalMetrics);
  const systemHealth = useAppSelector((state) => state.admin.systemHealth);

  const metrics = [
    {
      title: 'System Revenue',
      value: formatPrice(globalMetrics.revenue),
      icon: <AttachMoneyIcon sx={{ color: '#006d34' }} />,
      color: '#006d34',
    },
    {
      title: 'Active Users',
      value: globalMetrics.activeUsers.toLocaleString(),
      icon: <PeopleAltIcon sx={{ color: '#a33800' }} />,
      color: '#a33800',
    },
  ];

  return (
    <Box>
      <DeliveryAnalyticsWidget />
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {metrics.map((metric, idx) => (
          <Grid size={{ xs: 12, md: 6 }} key={idx}>
            <Card>
              <CardContent
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  p: 3,
                }}
              >
                <Box>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontWeight: 600, textTransform: 'uppercase' }}
                  >
                    {metric.title}
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', mt: 1, color: '#1a1c1e' }}>
                    {metric.value}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    bgcolor: 'rgba(0, 0, 0, 0.04)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {metric.icon}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                Platform Revenue Trend (Last 7 Days)
              </Typography>
              <Box
                sx={{
                  height: 300,
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  gap: 2,
                }}
              >
                {[65, 59, 80, 81, 56, 55, 90].map((val, idx) => (
                  <Box
                    key={idx}
                    sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                  >
                    <Box
                      sx={{
                        width: '100%',
                        height: `${val * 3}px`,
                        bgcolor: idx === 6 ? '#006d34' : 'rgba(0, 109, 52, 0.2)',
                        borderRadius: '4px 4px 0 0',
                      }}
                    />
                    <Typography variant="caption" sx={{ mt: 1, color: 'text.secondary' }}>
                      Day {idx + 1}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                System Health
              </Typography>
              <List disablePadding>
                <ListItem sx={{ px: 0, py: 1.5 }}>
                  <ListItemText primary="Microservices API" secondary="Latency: 42ms" />
                  <Chip
                    label={systemHealth.services}
                    icon={
                      systemHealth.services === 'HEALTHY' ? <CheckCircleIcon /> : <WarningIcon />
                    }
                    color={systemHealth.services === 'HEALTHY' ? 'success' : 'warning'}
                    size="small"
                  />
                </ListItem>
                <Divider />
                <ListItem sx={{ px: 0, py: 1.5 }}>
                  <ListItemText primary="Database Nodes" secondary="Replication Lag: 12ms" />
                  <Chip
                    label={systemHealth.database}
                    icon={
                      systemHealth.database === 'HEALTHY' ? <CheckCircleIcon /> : <WarningIcon />
                    }
                    color={systemHealth.database === 'HEALTHY' ? 'success' : 'warning'}
                    size="small"
                  />
                </ListItem>
                <Divider />
                <ListItem sx={{ px: 0, py: 1.5 }}>
                  <ListItemText primary="Third-Party Maps API" secondary="Quota: 82% used" />
                  <Chip label="HEALTHY" icon={<CheckCircleIcon />} color="success" size="small" />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
