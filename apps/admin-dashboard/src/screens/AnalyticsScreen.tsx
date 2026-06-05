import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  CircularProgress,
  Chip,
} from '@mui/material';
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  useGetPlatformOverviewQuery,
  useGetDeliveryAnalyticsQuery,
} from '../store/api/analyticsApi';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#a288fe'];

// Mock data for timeseries
const MOCK_REVENUE_DATA = [
  { name: 'Mon', revenue: 4000, orders: 240, activeUsers: 400 },
  { name: 'Tue', revenue: 3000, orders: 139, activeUsers: 300 },
  { name: 'Wed', revenue: 2000, orders: 980, activeUsers: 200 },
  { name: 'Thu', revenue: 2780, orders: 390, activeUsers: 278 },
  { name: 'Fri', revenue: 1890, orders: 480, activeUsers: 189 },
  { name: 'Sat', revenue: 2390, orders: 380, activeUsers: 239 },
  { name: 'Sun', revenue: 3490, orders: 430, activeUsers: 349 },
];

const MOCK_RETENTION_DATA = [
  { month: 'Jan', 'Month 1': 100, 'Month 2': 60, 'Month 3': 40, 'Month 4': 30 },
  { month: 'Feb', 'Month 1': 100, 'Month 2': 65, 'Month 3': 45, 'Month 4': 35 },
  { month: 'Mar', 'Month 1': 100, 'Month 2': 70, 'Month 3': 50, 'Month 4': 40 },
  { month: 'Apr', 'Month 1': 100, 'Month 2': 75, 'Month 3': 55, 'Month 4': 45 },
];

const MOCK_RESTAURANT_PERF = [
  { name: 'Burger King', rating: 4.8, fulfillmentTime: 12, volume: 450 },
  { name: 'Pizza Hut', rating: 4.5, fulfillmentTime: 18, volume: 380 },
  { name: 'Subway', rating: 4.2, fulfillmentTime: 8, volume: 300 },
  { name: 'KFC', rating: 4.6, fulfillmentTime: 15, volume: 420 },
];

export default function AnalyticsScreen() {
  const { data: platformData, isLoading: isPlatformLoading } = useGetPlatformOverviewQuery();
  const { data: deliveryData, isLoading: isDeliveryLoading } = useGetDeliveryAnalyticsQuery();

  if (isPlatformLoading || isDeliveryLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Business Intelligence Analytics
        </Typography>
        <Chip label="Real-time Data" color="primary" />
      </Box>

      {/* Top level summaries */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" variant="body2" gutterBottom>
                Total Platform Revenue
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                ${(platformData?.totalEarnings || 0).toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" variant="body2" gutterBottom>
                Total Orders Processed
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {(platformData?.totalOrders || 0).toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" variant="body2" gutterBottom>
                Avg Delivery Time
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {(deliveryData?.averageDeliveryTime || 0).toFixed(1)} mins
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" variant="body2" gutterBottom>
                Delivery Completion Rate
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                {(deliveryData?.completionRate || 0).toFixed(1)}%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Revenue and Orders Over Time */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                Revenue & Orders (Last 7 Days)
              </Typography>
              <Box sx={{ height: 350 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={MOCK_REVENUE_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1976d2" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#1976d2" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="revenue" stroke="#1976d2" fillOpacity={1} fill="url(#colorRevenue)" />
                    <Line type="monotone" dataKey="orders" stroke="#2e7d32" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Customer Active Ratio */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                Customer Activity
              </Typography>
              <Box sx={{ height: 350, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <ResponsiveContainer width="100%" height="80%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Active Daily', value: 400 },
                        { name: 'Active Weekly', value: 800 },
                        { name: 'Dormant', value: 300 }
                      ]}
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {MOCK_REVENUE_DATA.map((_entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Retention Cohort Analysis */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                Customer Retention by Cohort
              </Typography>
              <Box sx={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MOCK_RETENTION_DATA} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="Month 1" stackId="a" fill="#1976d2" />
                    <Bar dataKey="Month 2" stackId="a" fill="#2196f3" />
                    <Bar dataKey="Month 3" stackId="a" fill="#64b5f6" />
                    <Bar dataKey="Month 4" stackId="a" fill="#bbdefb" />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Restaurant Performance */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                Top Restaurant Performance
              </Typography>
              <Box sx={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart layout="vertical" data={MOCK_RESTAURANT_PERF} margin={{ top: 20, right: 30, left: 40, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="volume" name="Order Volume" fill="#ffb300" />
                    <Bar dataKey="fulfillmentTime" name="Avg Prep Time (mins)" fill="#e53935" />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
