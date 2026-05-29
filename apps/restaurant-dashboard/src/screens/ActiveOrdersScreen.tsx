import React, { useState } from 'react';
import {
  Box,
  Tabs,
  Tab,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Divider,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from '@mui/material';
import { useAppSelector, useAppDispatch } from '../store';
import { updateOrderStatus } from '../store/slices/restaurantSlice';
import { formatPrice } from '@fooddash/shared';

export default function ActiveOrdersScreen() {
  const activeOrders = useAppSelector((state) => state.restaurant.activeOrders);
  const dispatch = useAppDispatch();

  const [tabValue, setTabValue] = useState(0);
  const [etaValues, setEtaValues] = useState<Record<string, number>>({});

  const tabsMapping = [
    { label: 'New Requests', status: 'RECEIVED' },
    { label: 'Preparing', status: 'PREPARING' },
    { label: 'Ready for Pickup', status: 'READY' },
  ];

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleEtaChange = (orderId: string, eta: number) => {
    setEtaValues((prev) => ({ ...prev, [orderId]: eta }));
  };

  const handleAccept = (orderId: string) => {
    const eta = etaValues[orderId] || 15;
    dispatch(updateOrderStatus({ id: orderId, status: 'PREPARING', etaMinutes: eta }));
  };

  const handleMarkReady = (orderId: string) => {
    dispatch(updateOrderStatus({ id: orderId, status: 'READY' }));
  };

  const handleComplete = (orderId: string) => {
    dispatch(updateOrderStatus({ id: orderId, status: 'COMPLETED' }));
  };

  const filteredOrders = activeOrders.filter(
    (order) => order.status === (tabsMapping[tabValue]?.status || ''),
  );

  return (
    <Box>
      {/* Status Tab Headers */}
      <Tabs
        value={tabValue}
        onChange={handleTabChange}
        textColor="primary"
        indicatorColor="primary"
        sx={{ borderBottom: '1px solid #bbcbba', mb: 3 }}
      >
        {tabsMapping.map((t, idx) => {
          const count = activeOrders.filter((o) => o.status === t.status).length;
          return (
            <Tab
              key={idx}
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {t.label}
                  </Typography>
                  <Box
                    sx={{
                      bgcolor: count > 0 ? '#006d34' : '#eeeef0',
                      color: count > 0 ? '#ffffff' : '#3c4a3d',
                      fontSize: 11,
                      fontWeight: 'bold',
                      px: 1,
                      py: 0.25,
                      borderRadius: '10px',
                    }}
                  >
                    {count}
                  </Box>
                </Box>
              }
            />
          );
        })}
      </Tabs>

      {/* Orders Grid */}
      {filteredOrders.length === 0 ? (
        <Box sx={{ py: 8, textAlign: 'center' }}>
          <Typography variant="body1" color="text.secondary">
            No active orders in this stage.
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {filteredOrders.map((order) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={order.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ p: 3, flexGrow: 1 }}>
                  {/* Order Header */}
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      mb: 2,
                    }}
                  >
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        {order.id}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Placed at:{' '}
                        {new Date(order.createdAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#1a1c1e' }}>
                      {order.customerName}
                    </Typography>
                  </Box>

                  <Divider sx={{ my: 1.5 }} />

                  {/* Items List */}
                  <Box sx={{ my: 2 }}>
                    {order.items.map((item, idx) => (
                      <Box
                        key={idx}
                        sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}
                      >
                        <Typography variant="body2" sx={{ color: '#1a1c1e' }}>
                          {item.quantity}x {item.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {formatPrice(item.price * item.quantity)}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  <Divider sx={{ my: 1.5 }} />

                  {/* Total Value */}
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mb: 3,
                    }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      Total (incl. tax)
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#006d34' }}>
                      {formatPrice(order.total)}
                    </Typography>
                  </Box>

                  {/* Contextual Action Controllers */}
                  {order.status === 'RECEIVED' && (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <FormControl size="small" fullWidth>
                        <InputLabel>Prep Time Estimation</InputLabel>
                        <Select
                          value={etaValues[order.id] || 15}
                          label="Prep Time Estimation"
                          onChange={(e) => handleEtaChange(order.id, e.target.value as number)}
                        >
                          <MenuItem value={10}>10 mins</MenuItem>
                          <MenuItem value={15}>15 mins</MenuItem>
                          <MenuItem value={20}>20 mins</MenuItem>
                          <MenuItem value={25}>25 mins</MenuItem>
                          <MenuItem value={30}>30 mins</MenuItem>
                        </Select>
                      </FormControl>
                      <Button
                        onClick={() => handleAccept(order.id)}
                        variant="contained"
                        color="primary"
                        fullWidth
                      >
                        Accept Request
                      </Button>
                    </Box>
                  )}

                  {order.status === 'PREPARING' && (
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block', mb: 1 }}
                      >
                        Estimated Completion: {order.etaMinutes} mins
                      </Typography>
                      <Button
                        onClick={() => handleMarkReady(order.id)}
                        variant="contained"
                        color="primary"
                        fullWidth
                      >
                        Mark Ready for Delivery
                      </Button>
                    </Box>
                  )}

                  {order.status === 'READY' && (
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block', mb: 1 }}
                      >
                        Waiting for driver pickup
                      </Typography>
                      <Button
                        onClick={() => handleComplete(order.id)}
                        variant="contained"
                        color="primary"
                        fullWidth
                      >
                        Confirm Handed to Driver
                      </Button>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
