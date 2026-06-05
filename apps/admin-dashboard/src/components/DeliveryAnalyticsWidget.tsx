import React from 'react';
import { Card, CardContent, Typography, Grid, CircularProgress, Box, Tooltip, IconButton } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import { useGetDeliveryAnalyticsQuery } from '../store/api/analyticsApi';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import TimerIcon from '@mui/icons-material/Timer';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import DataUsageIcon from '@mui/icons-material/DataUsage';

export const DeliveryAnalyticsWidget: React.FC = () => {
  const { data: analytics, isLoading, isError } = useGetDeliveryAnalyticsQuery(undefined, {
    pollingInterval: 30000, // Refresh every 30s
  });

  if (isLoading) {
    return (
      <Card sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Card>
    );
  }

  if (isError || !analytics) {
    return (
      <Card sx={{ height: '100%', p: 2 }}>
        <Typography color="error">Failed to load delivery analytics.</Typography>
      </Card>
    );
  }

  const formatNumber = (num: number) => Number(num.toFixed(1));

  const stats = [
    {
      label: 'Avg Delivery Time',
      value: `${formatNumber(analytics.averageDeliveryTime)} mins`,
      icon: <TimerIcon color="primary" fontSize="large" />,
      tooltip: 'Average time from order placement to delivery',
    },
    {
      label: 'Acceptance Rate',
      value: `${formatNumber(analytics.acceptanceRate)}%`,
      icon: <CheckCircleIcon color="success" fontSize="large" />,
      tooltip: 'Percentage of dispatch offers accepted by drivers',
    },
    {
      label: 'Completion Rate',
      value: `${formatNumber(analytics.completionRate)}%`,
      icon: <DataUsageIcon color="info" fontSize="large" />,
      tooltip: 'Percentage of accepted orders successfully delivered',
    },
    {
      label: 'Driver Utilization',
      value: `${formatNumber(analytics.driverUtilization)}%`,
      icon: <DirectionsCarIcon color="secondary" fontSize="large" />,
      tooltip: 'Percentage of online drivers currently on a delivery',
    },
    {
      label: 'Late Deliveries',
      value: analytics.lateDeliveries,
      icon: <WarningAmberIcon color="warning" fontSize="large" />,
      tooltip: 'Deliveries taking longer than 45 minutes',
    },
  ];

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
          Global Delivery Analytics
          <Tooltip title="Real-time performance metrics across the platform">
            <IconButton size="small" sx={{ ml: 1 }}>
              <InfoIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Typography>

        <Grid container spacing={3} sx={{ mt: 1 }}>
          {stats.map((stat, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 2.4 }} key={index}>
              <Box sx={{ 
                p: 2, 
                bgcolor: 'background.default', 
                borderRadius: 2,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                height: '100%'
              }}>
                <Box sx={{ mb: 1 }}>
                  {stat.icon}
                </Box>
                <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                  {stat.label}
                  <Tooltip title={stat.tooltip}>
                    <InfoIcon sx={{ fontSize: 14, ml: 0.5, color: 'text.disabled' }} />
                  </Tooltip>
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
};
