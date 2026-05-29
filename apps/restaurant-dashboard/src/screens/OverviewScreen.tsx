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
} from '@mui/material';
import PaymentsIcon from '@mui/icons-material/Payments';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ChecklistIcon from '@mui/icons-material/Checklist';
import { useAppSelector } from '../store';
import { formatPrice } from '@fooddash/shared';

export default function OverviewScreen() {
  const activeOrders = useAppSelector((state) => state.restaurant.activeOrders);
  const menuItems = useAppSelector((state) => state.restaurant.menuItems);

  const totalSales = 124250; // $1,242.50
  const avgPrepTime = '12.4 mins';
  const itemsInStock = menuItems.filter((i) => i.isAvailable).length;

  const metrics = [
    {
      title: "Today's Revenue",
      value: formatPrice(totalSales),
      icon: <PaymentsIcon sx={{ color: '#006d34' }} />,
      color: '#006d34',
    },
    {
      title: 'Active Orders',
      value: activeOrders.length.toString(),
      icon: <ShoppingBagIcon sx={{ color: '#a33800' }} />,
      color: '#a33800',
    },
    {
      title: 'Avg. Prep Time',
      value: avgPrepTime,
      icon: <AccessTimeIcon sx={{ color: '#99452a' }} />,
      color: '#99452a',
    },
    {
      title: 'Items In Stock',
      value: `${itemsInStock}/${menuItems.length}`,
      icon: <ChecklistIcon sx={{ color: '#006d34' }} />,
      color: '#006d34',
    },
  ];

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Metric Cards Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {metrics.map((metric, idx) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={idx}>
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
                    sx={{ fontWeight: 600, uppercase: 'true' }}
                  >
                    {metric.title}
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', mt: 1, color: '#1a1c1e' }}>
                    {metric.value}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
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

      {/* Main Charts & Feed Section */}
      <Grid container spacing={3}>
        {/* Mock Hourly Sales Graph */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Hourly Sales Trend
              </Typography>
              <Box
                sx={{
                  height: 260,
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  pt: 2,
                  gap: 1,
                }}
              >
                {[120, 240, 180, 310, 420, 290, 560, 480, 610, 750, 680, 920].map((val, idx) => (
                  <Box
                    key={idx}
                    sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                  >
                    <Box
                      sx={{
                        width: '100%',
                        height: `${(val / 1000) * 200}px`,
                        bgcolor: idx === 11 ? '#006d34' : 'rgba(0, 109, 52, 0.2)',
                        borderRadius: '4px 4px 0 0',
                        '&:hover': {
                          bgcolor: '#006d34',
                        },
                      }}
                    />
                    <Typography
                      variant="caption"
                      sx={{ mt: 1, color: 'text.secondary', fontSize: 10 }}
                    >
                      {idx + 11}h
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Live Order Feeds */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: '100%' }}>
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
                              {order.customerName}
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
                            Order {order.id} • {formatPrice(order.total)}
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
