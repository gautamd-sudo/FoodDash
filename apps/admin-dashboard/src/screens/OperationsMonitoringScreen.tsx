import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  CircularProgress,
  Chip,
} from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import WarningIcon from '@mui/icons-material/Warning';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import TimelineIcon from '@mui/icons-material/Timeline';
import { useGetOperationsOverviewQuery } from '../store/api/analyticsApi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const mockChartData = [
  { time: '10:00', orders: 120, latency: 45 },
  { time: '10:05', orders: 135, latency: 48 },
  { time: '10:10', orders: 160, latency: 52 },
  { time: '10:15', orders: 190, latency: 60 },
  { time: '10:20', orders: 250, latency: 85 },
  { time: '10:25', orders: 310, latency: 120 }, // Peak load
  { time: '10:30', orders: 280, latency: 90 },
];

export default function OperationsMonitoringScreen() {
  const { data: operations, isLoading, error } = useGetOperationsOverviewQuery(undefined, {
    pollingInterval: 30000, // Poll every 30 seconds for live updates
  });

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !operations) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography color="error">Failed to load operations dashboard.</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Launch Monitoring Dashboard
        </Typography>
        <Chip label="Live Updates Active" color="success" size="small" />
      </Box>

      {/* Top Level KPIs */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <TimelineIcon color="primary" />
                <Typography color="text.secondary" variant="body2" sx={{ fontWeight: 'bold' }}>
                  Live Orders
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {operations.liveOrders}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <LocalShippingIcon color="info" />
                <Typography color="text.secondary" variant="body2" sx={{ fontWeight: 'bold' }}>
                  Active Drivers
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {operations.activeDrivers} / {operations.totalDrivers}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <RestaurantIcon color="warning" />
                <Typography color="text.secondary" variant="body2" sx={{ fontWeight: 'bold' }}>
                  Online Restaurants
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {operations.activeRestaurants} / {operations.totalRestaurants}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <AttachMoneyIcon color="success" />
                <Typography color="text.secondary" variant="body2" sx={{ fontWeight: 'bold' }}>
                  Revenue Today
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                ${(operations.revenueToday / 100).toFixed(2)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <SupportAgentIcon color="error" />
                <Typography color="text.secondary" variant="body2" sx={{ fontWeight: 'bold' }}>
                  Open Tickets
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 'bold', color: operations.openSupportTickets > 10 ? 'error.main' : 'text.primary' }}>
                {operations.openSupportTickets}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  Live Orders & System Health (Recharts)
                </Typography>
                <Chip label="Real-time Stream" size="small" sx={{ bgcolor: 'rgba(0, 109, 52, 0.1)', color: '#006d34' }} />
              </Box>
              <Box sx={{ mt: 2, height: 400 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={mockChartData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Line yAxisId="left" type="monotone" dataKey="orders" stroke="#006d34" activeDot={{ r: 8 }} name="Live Orders" />
                    <Line yAxisId="right" type="monotone" dataKey="latency" stroke="#ba1a1a" name="API Latency (ms)" />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Active Alerts & Events
              </Typography>
              <List>
                {operations.criticalAlerts > 0 && (
                  <ListItem sx={{ bgcolor: 'rgba(186, 26, 26, 0.05)', borderRadius: 1, mb: 1 }}>
                    <ListItemIcon>
                      <WarningIcon color="error" />
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography sx={{ fontWeight: 'bold', color: 'error.main' }}>
                          High Delivery Delay
                        </Typography>
                      }
                      secondary="Downtown Sector - Average ETA > 45 mins"
                    />
                  </ListItem>
                )}
                <ListItem sx={{ bgcolor: 'rgba(0, 109, 52, 0.05)', borderRadius: 1, mb: 1 }}>
                  <ListItemIcon>
                    <LocalShippingIcon sx={{ color: '#006d34' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography sx={{ fontWeight: 'bold', color: '#006d34' }}>
                        Fleet Status Normal
                      </Typography>
                    }
                    secondary={`${operations.activeDrivers} active drivers on shift`}
                  />
                </ListItem>
                <ListItem sx={{ bgcolor: 'rgba(25, 118, 210, 0.05)', borderRadius: 1 }}>
                  <ListItemIcon>
                    <TimelineIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                        Order Volume Peak
                      </Typography>
                    }
                    secondary="12% higher volume than usual for this hour"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
