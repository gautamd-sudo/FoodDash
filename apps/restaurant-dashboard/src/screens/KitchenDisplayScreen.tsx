import { Box, Card, CardContent, Typography, Button, Paper, Divider } from '@mui/material';
import { useGetOrdersQuery, useUpdateOrderStatusMutation } from '../store/api/ordersApi';
import { Order, OrderStatus } from '@fooddash/types';
import { PreparationTimer } from '../components/PreparationTimer';

const KANBAN_COLUMNS: { title: string; status: OrderStatus; color: string }[] = [
  { title: 'NEW', status: 'PLACED', color: '#cd4800' },
  { title: 'ACCEPTED', status: 'CONFIRMED', color: '#005cbb' },
  { title: 'PREPARING', status: 'PREPARING', color: '#006d34' },
  { title: 'READY', status: 'READY_FOR_PICKUP', color: '#4a6546' },
];

export default function KitchenDisplayScreen() {
  const { data: orders = [], isLoading } = useGetOrdersQuery();
  const [updateOrderStatus] = useUpdateOrderStatusMutation();

  const handleUpdateStatus = (id: string, newStatus: OrderStatus, estimatedPrepTime?: number) => {
    updateOrderStatus({ id, status: newStatus, estimatedPrepTime });
  };

  if (isLoading) {
    return <Typography sx={{ p: 3 }}>Loading kitchen board...</Typography>;
  }

  const getAction = (order: Order) => {
    switch (order.status) {
      case 'PLACED':
        return (
          <Button
            variant="contained"
            color="primary"
            fullWidth
            onClick={() => handleUpdateStatus(order.id, 'CONFIRMED', 15)}
          >
            Accept
          </Button>
        );
      case 'CONFIRMED':
        return (
          <Button
            variant="contained"
            color="secondary"
            fullWidth
            onClick={() => handleUpdateStatus(order.id, 'PREPARING')}
          >
            Start Prep
          </Button>
        );
      case 'PREPARING':
        return (
          <Button
            variant="contained"
            color="success"
            fullWidth
            onClick={() => handleUpdateStatus(order.id, 'READY_FOR_PICKUP')}
          >
            Mark Ready
          </Button>
        );
      default:
        return null;
    }
  };

  return (
    <Box sx={{ height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', gap: 2, height: '100%', overflowX: 'auto', pb: 2 }}>
        {KANBAN_COLUMNS.map((col) => {
          const colOrders = orders.filter((o) => o.status === col.status);

          return (
            <Box
              key={col.status}
              sx={{ minWidth: 320, flex: 1, display: 'flex', flexDirection: 'column' }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  mb: 2,
                  bgcolor: 'rgba(0,0,0,0.03)',
                  borderTop: `4px solid ${col.color}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                  {col.title}
                </Typography>
                <Box
                  sx={{
                    bgcolor: col.color,
                    color: '#fff',
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 1,
                    fontWeight: 'bold',
                  }}
                >
                  {colOrders.length}
                </Box>
              </Paper>

              <Box sx={{ flexGrow: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
                {colOrders.map((order) => (
                  <Card key={order.id} sx={{ borderLeft: `6px solid ${col.color}` }}>
                    <CardContent sx={{ p: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                          #{order.id.slice(0, 8)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </Typography>
                      </Box>
                      
                      {(order as any).estimatedPrepTime && order.status === 'PREPARING' && (
                        <Box sx={{ mb: 1 }}>
                          <PreparationTimer 
                            status={order.status} 
                            updatedAt={order.updatedAt} 
                            estimatedPrepTime={(order as any).estimatedPrepTime} 
                          />
                        </Box>
                      )}

                      <Divider sx={{ my: 1 }} />
                      
                      <Box sx={{ my: 1 }}>
                        {order.items.map((item, idx) => (
                          <Box key={idx} sx={{ mb: 1 }}>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {item.quantity}x {item.name}
                            </Typography>
                            {item.selectedModifiers?.map((mod, mIdx) => (
                              <Typography key={mIdx} variant="caption" sx={{ display: 'block', color: 'text.secondary', ml: 2 }}>
                                + {mod.name}
                              </Typography>
                            ))}
                          </Box>
                        ))}
                      </Box>
                      
                      <Box sx={{ mt: 2 }}>
                        {getAction(order)}
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
