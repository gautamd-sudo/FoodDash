import { useState } from 'react';
import { Box, Card, Typography, Grid, Button, Slider, Chip, Divider, Avatar } from '@mui/material';
import { useAppSelector, useAppDispatch } from '../store';
import { updateRestaurantStatus, updateRestaurantCommission } from '../store/slices/adminSlice';
import StoreIcon from '@mui/icons-material/Store';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

export default function RestaurantManagementScreen() {
  const restaurants = useAppSelector((state) => state.admin.restaurants);
  const dispatch = useAppDispatch();
  const [commissions, setCommissions] = useState<Record<string, number>>(
    restaurants.reduce((acc, r) => ({ ...acc, [r.id]: r.commissionRate }), {}),
  );

  const handleCommissionChange = (id: string, value: number) => {
    setCommissions((prev) => ({ ...prev, [id]: value }));
  };

  const handleSaveCommission = (id: string) => {
    dispatch(updateRestaurantCommission({ id, rate: commissions[id] || 0 }));
  };

  const handleApprove = (id: string) => {
    dispatch(updateRestaurantStatus({ id, status: 'APPROVED' }));
  };

  const handleReject = (id: string) => {
    dispatch(updateRestaurantStatus({ id, status: 'REJECTED' }));
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {restaurants.map((rest) => (
          <Grid size={{ xs: 12, md: 6 }} key={rest.id}>
            <Card sx={{ border: 'none', boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.05)' }}>
              <Box sx={{ p: 3 }}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 2,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ bgcolor: 'rgba(0, 109, 52, 0.1)', color: '#006d34' }}>
                      <StoreIcon />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        {rest.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        ID: {rest.id} • {rest.address}
                      </Typography>
                    </Box>
                  </Box>
                  <Chip
                    label={rest.status}
                    size="small"
                    color={
                      rest.status === 'APPROVED'
                        ? 'success'
                        : rest.status === 'PENDING'
                          ? 'warning'
                          : 'error'
                    }
                  />
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ mb: 3 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                    Commission Rate: {commissions[rest.id]}%
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Slider
                      value={commissions[rest.id]}
                      onChange={(_e, val) => handleCommissionChange(rest.id, val as number)}
                      min={0}
                      max={35}
                      valueLabelDisplay="auto"
                      sx={{ color: '#006d34' }}
                    />
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => handleSaveCommission(rest.id)}
                      disabled={commissions[rest.id] === rest.commissionRate}
                    >
                      Save
                    </Button>
                  </Box>
                </Box>

                {rest.status === 'PENDING' && (
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button
                      variant="contained"
                      color="primary"
                      startIcon={<CheckIcon />}
                      fullWidth
                      onClick={() => handleApprove(rest.id)}
                    >
                      Approve Application
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      startIcon={<CloseIcon />}
                      fullWidth
                      onClick={() => handleReject(rest.id)}
                    >
                      Reject
                    </Button>
                  </Box>
                )}
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
