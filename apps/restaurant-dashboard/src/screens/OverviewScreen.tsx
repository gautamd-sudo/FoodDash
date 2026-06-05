import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
  CircularProgress,
} from '@mui/material';
import PaymentsIcon from '@mui/icons-material/Payments';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import ReceiptIcon from '@mui/icons-material/Receipt';
import { useAppSelector } from '../store';
import { formatPrice } from '@fooddash/shared';
import { useGetRestaurantAnalyticsQuery } from '../store/api/analyticsApi';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function OverviewScreen() {
  const activeOrders = useAppSelector((state) => state.restaurant.activeOrders);
  const { data: analytics, isLoading } = useGetRestaurantAnalyticsQuery();

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  const metrics = analytics
    ? [
        {
          title: "Today's Revenue",
          value: formatPrice(analytics.revenueToday),
          icon: <PaymentsIcon sx={{ color: '#006d34' }} />,
          color: '#006d34',
        },
        {
          title: 'Orders Today',
          value: analytics.ordersToday.toString(),
          icon: <ShoppingBagIcon sx={{ color: '#a33800' }} />,
          color: '#a33800',
        },
        {
          title: 'Avg. Order Value',
          value: formatPrice(analytics.averageOrderValue),
          icon: <ReceiptIcon sx={{ color: '#004b87' }} />,
          color: '#004b87',
        },
      ]
    : [];

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Metric Cards Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {metrics.map((metric, idx) => (
          <Grid size={{ xs: 12, md: 4 }} key={idx}>
            <Card sx={{ borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <CardContent
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  p: 3,
                  '&:last-child': { pb: 3 },
                }}
              >
                <Box>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}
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
                    bgcolor: `${metric.color}15`,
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

      {/* Main Charts & Feed Section */}
      <Grid container spacing={3}>
        {/* Top Selling Items Graph */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ height: '100%', borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
            <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                Top Selling Items
              </Typography>
              <Box sx={{ flexGrow: 1, minHeight: 300 }}>
                {analytics?.topSellingItems && analytics.topSellingItems.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={analytics.topSellingItems} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#666', fontSize: 12 }} 
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#666', fontSize: 12 }}
                      />
                      <Tooltip 
                        cursor={{ fill: 'rgba(0, 109, 52, 0.05)' }}
                        contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                      />
                      <Bar 
                        dataKey="quantity" 
                        fill="#006d34" 
                        radius={[4, 4, 0, 0]} 
                        barSize={40}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <Typography color="text.secondary" sx={{ textAlign: 'center', mt: 10 }}>
                    No data available
                  </Typography>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Live Order Feeds */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: '100%', borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Live Activity Log
              </Typography>
              <List sx={{ p: 0 }}>
                {activeOrders.map((order, index) => (
                  <React.Fragment key={order.id}>
                    {index > 0 && <Divider variant="inset" component="li" />}
                    <ListItem alignItems="flex-start" sx={{ px: 0, py: 1.5 }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'rgba(0, 109, 52, 0.08)', color: '#006d34' }}>
                          🛍️
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                              {order.customerName || 'Customer'}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="primary"
                              sx={{ fontWeight: 'bold' }}
                            >
                              {order.status}
                            </Typography>
                          </Box>
                        }
                        secondary={
                          <Typography variant="caption" color="text.secondary">
                            Order {order.id.slice(-6)} • {formatPrice(order.total)}
                          </Typography>
                        }
                      />
                    </ListItem>
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
