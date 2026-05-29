import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Checkbox,
  FormControlLabel,
  Paper,
  Divider,
} from '@mui/material';
import { useAppSelector, useAppDispatch } from '../store';
import { moveKitchenTicket } from '../store/slices/restaurantSlice';

export default function KitchenBoardScreen() {
  const kitchenTickets = useAppSelector((state) => state.restaurant.kitchenTickets);
  const dispatch = useAppDispatch();

  // State to track checked items on kitchen tickets (to help chefs check off prep tasks)
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const handleCheckboxToggle = (ticketId: string, itemIdx: number) => {
    const key = `${ticketId}-${itemIdx}`;
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleStartCooking = (ticketId: string) => {
    dispatch(moveKitchenTicket({ id: ticketId, status: 'PREPARING' }));
  };

  const handleFinishCooking = (ticketId: string) => {
    dispatch(moveKitchenTicket({ id: ticketId, status: 'READY' }));
  };

  const columns = [
    { title: 'Incoming Tickets', status: 'INCOMING' as const, color: '#cd4800' },
    { title: 'In Preparation', status: 'PREPARING' as const, color: '#006d34' },
  ];

  return (
    <Box sx={{ height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
      <Grid container spacing={3} sx={{ flexGrow: 1, height: '100%' }}>
        {columns.map((col, idx) => {
          const tickets = kitchenTickets.filter((t) => t.status === col.status);
          return (
            <Grid
              size={{ xs: 12, md: 6 }}
              key={idx}
              sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}
            >
              {/* Column Header */}
              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  mb: 2,
                  bgcolor: 'rgba(0, 0, 0, 0.03)',
                  border: '1px solid #bbcbba',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: col.color }}>
                  {col.title}
                </Typography>
                <Box
                  sx={{
                    bgcolor: col.color,
                    color: '#ffffff',
                    px: 1.5,
                    py: 0.5,
                    borderRadius: '12px',
                    fontWeight: 'bold',
                    fontSize: 12,
                  }}
                >
                  {tickets.length}
                </Box>
              </Paper>

              {/* Tickets List */}
              <Box
                sx={{
                  flexGrow: 1,
                  overflowY: 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                  pb: 4,
                }}
              >
                {tickets.length === 0 ? (
                  <Box
                    sx={{
                      py: 6,
                      textAlign: 'center',
                      bgcolor: '#ffffff',
                      border: '1px dashed #bbcbba',
                      borderRadius: 2,
                    }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      No active tickets in this section.
                    </Typography>
                  </Box>
                ) : (
                  tickets.map((ticket) => (
                    <Card key={ticket.id} sx={{ borderLeft: `6px solid ${col.color}` }}>
                      <CardContent sx={{ p: 2.5 }}>
                        {/* Ticket Header */}
                        <Box
                          sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            mb: 1.5,
                          }}
                        >
                          <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                            {ticket.id}
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#a33800' }}>
                            {ticket.tableNumber || 'Delivery'}
                          </Typography>
                        </Box>

                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: 'block', mb: 1 }}
                        >
                          Customer: {ticket.customerName || 'Anonymous'}
                        </Typography>

                        <Divider sx={{ my: 1 }} />

                        {/* Items Checklist */}
                        <Box sx={{ my: 1.5 }}>
                          {ticket.items.map((item, itemIdx) => {
                            const isChecked = checkedItems[`${ticket.id}-${itemIdx}`] || false;
                            return (
                              <Box key={itemIdx} sx={{ mb: 0.5 }}>
                                <FormControlLabel
                                  control={
                                    <Checkbox
                                      checked={isChecked}
                                      onChange={() => handleCheckboxToggle(ticket.id, itemIdx)}
                                      color="primary"
                                      size="small"
                                    />
                                  }
                                  label={
                                    <Box>
                                      <Typography
                                        variant="body2"
                                        sx={{
                                          textDecoration: isChecked ? 'line-through' : 'none',
                                          color: isChecked ? 'text.secondary' : '#1a1c1e',
                                          fontWeight: 600,
                                        }}
                                      >
                                        {item.quantity}x {item.name}
                                      </Typography>
                                      {item.notes && (
                                        <Typography
                                          variant="caption"
                                          sx={{
                                            color: '#a33800',
                                            fontStyle: 'italic',
                                            display: 'block',
                                          }}
                                        >
                                          📝 {item.notes}
                                        </Typography>
                                      )}
                                    </Box>
                                  }
                                />
                              </Box>
                            );
                          })}
                        </Box>

                        <Divider sx={{ my: 1 }} />

                        {/* Actions */}
                        <Box
                          sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            mt: 2,
                          }}
                        >
                          <Typography variant="caption" color="text.secondary">
                            Elapsed: {Math.floor(ticket.elapsedSeconds / 60)} mins
                          </Typography>

                          {ticket.status === 'INCOMING' ? (
                            <Button
                              onClick={() => handleStartCooking(ticket.id)}
                              variant="contained"
                              color="primary"
                              size="small"
                            >
                              Start Cooking
                            </Button>
                          ) : (
                            <Button
                              onClick={() => handleFinishCooking(ticket.id)}
                              variant="contained"
                              color="secondary"
                              size="small"
                            >
                              Finish Prep
                            </Button>
                          )}
                        </Box>
                      </CardContent>
                    </Card>
                  ))
                )}
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
