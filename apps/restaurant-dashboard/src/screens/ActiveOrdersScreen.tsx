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
  CircularProgress,
} from '@mui/material';
import { formatPrice } from '@fooddash/shared';
import { useGetOrdersQuery, useUpdateOrderStatusMutation } from '../store/api/ordersApi';
import { Order, OrderStatus } from '@fooddash/types';
import { PreparationTimer } from '../components/PreparationTimer';
import { OrderDetailsModal } from '../components/OrderDetailsModal';

export default function ActiveOrdersScreen() {
  const { data: orders = [], isLoading } = useGetOrdersQuery();
  const [updateOrderStatus] = useUpdateOrderStatusMutation();

  const [tabValue, setTabValue] = useState(0);
  const [etaValues, setEtaValues] = useState<Record<string, number>>({});
  
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const tabsMapping: { label: string; status: OrderStatus }[] = [
    { label: 'New Requests (PLACED)', status: 'PLACED' },
    { label: 'Preparing', status: 'PREPARING' },
    { label: 'Ready for Pickup', status: 'READY_FOR_PICKUP' },
  ];

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleEtaChange = (orderId: string, eta: number) => {
    setEtaValues((prev) => ({ ...prev, [orderId]: eta }));
  };

  const handleAccept = async (orderId: string) => {
    const eta = etaValues[orderId] || 15;
    await updateOrderStatus({ id: orderId, status: 'PREPARING', estimatedPrepTime: eta });
  };

  const handleReject = async (orderId: string) => {
    await updateOrderStatus({ id: orderId, status: 'CANCELLED' });
  };

  const handleMarkReady = async (orderId: string) => {
    await updateOrderStatus({ id: orderId, status: 'READY_FOR_PICKUP' });
  };

  const openDetails = (order: Order) => {
    setSelectedOrder(order);
    setDetailsOpen(true);
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  const activeOrders = orders.filter((o) =>
    ['PLACED', 'PREPARING', 'READY_FOR_PICKUP'].includes(o.status)
  );

  const filteredOrders = activeOrders.filter(
    (order) => order.status === tabsMapping[tabValue]?.status
  );

  return (
    <Box>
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
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        #{order.id.slice(0, 8)}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Placed at:{' '}
                        {new Date(order.createdAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </Typography>
                    </Box>
                    <Button size="small" variant="outlined" onClick={() => openDetails(order)}>
                      Details
                    </Button>
                  </Box>

                  <Divider sx={{ my: 1.5 }} />

                  <Box sx={{ my: 2 }}>
                    {order.items.slice(0, 2).map((item, idx) => (
                      <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" sx={{ color: '#1a1c1e' }} noWrap>
                          {item.quantity}x {item.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {formatPrice(item.basePrice * item.quantity)}
                        </Typography>
                      </Box>
                    ))}
                    {order.items.length > 2 && (
                      <Typography variant="caption" color="text.secondary">
                        + {order.items.length - 2} more items
                      </Typography>
                    )}
                  </Box>

                  <Divider sx={{ my: 1.5 }} />

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="body2" color="text.secondary">
                      Total
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#006d34' }}>
                      {formatPrice(order.total)}
                    </Typography>
                  </Box>

                  {order.status === 'PLACED' && (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <FormControl size="small" fullWidth>
                        <InputLabel>Prep Time (mins)</InputLabel>
                        <Select
                          value={etaValues[order.id] || 15}
                          label="Prep Time (mins)"
                          onChange={(e) => handleEtaChange(order.id, e.target.value as number)}
                        >
                          {[10, 15, 20, 25, 30, 45, 60].map((min) => (
                            <MenuItem key={min} value={min}>
                              {min} mins
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button
                          onClick={() => handleReject(order.id)}
                          variant="outlined"
                          color="error"
                          fullWidth
                        >
                          Reject
                        </Button>
                        <Button
                          onClick={() => handleAccept(order.id)}
                          variant="contained"
                          color="primary"
                          fullWidth
                        >
                          Accept
                        </Button>
                      </Box>
                    </Box>
                  )}

                  {order.status === 'PREPARING' && (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <PreparationTimer
                        status={order.status}
                        updatedAt={order.updatedAt}
                        // We might need to pass estimatedPrepTime if we stored it somewhere, 
                        // but normally it should be on the order object if backend supports it.
                        // Assuming order object has estimatedPrepTime, if not we default.
                        estimatedPrepTime={(order as any).estimatedPrepTime || 15}
                      />
                      <Button
                        onClick={() => handleMarkReady(order.id)}
                        variant="contained"
                        color="primary"
                        fullWidth
                      >
                        Ready for Pickup
                      </Button>
                    </Box>
                  )}

                  {order.status === 'READY_FOR_PICKUP' && (
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                        Waiting for driver pickup
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <OrderDetailsModal open={detailsOpen} order={selectedOrder} onClose={() => setDetailsOpen(false)} />
    </Box>
  );
}
