import React from 'react';
import { Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip } from '@mui/material';
import { useGetRestaurantsQuery, useUpdateRestaurantStatusMutation } from '../../store/api/restaurantsApi';

export const ApprovalListScreen: React.FC = () => {
  const { data: restaurants, isLoading } = useGetRestaurantsQuery();
  const [updateStatus] = useUpdateRestaurantStatusMutation();

  const handleStatusChange = async (id: string, status: 'APPROVED' | 'REJECTED') => {
    try {
      await updateStatus({ id, status }).unwrap();
    } catch (err) {
      console.error(err);
    }
  };

  if (isLoading) return <Typography>Loading restaurants...</Typography>;

  const pendingRestaurants = restaurants?.filter(r => r.approvalStatus === 'PENDING') || [];
  const reviewedRestaurants = restaurants?.filter(r => r.approvalStatus !== 'PENDING') || [];

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>Restaurant Approvals</Typography>

      <Typography variant="h6" sx={{ mt: 4, mb: 2 }}>Pending Applications ({pendingRestaurants.length})</Typography>
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Address</TableCell>
              <TableCell>Cuisine Types</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {pendingRestaurants.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center">No pending applications</TableCell>
              </TableRow>
            )}
            {pendingRestaurants.map((row) => (
              <TableRow key={row._id}>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.address}</TableCell>
                <TableCell>
                  {row.cuisineTypes?.map((c: string) => <Chip key={c} label={c} size="small" sx={{ mr: 1 }} />)}
                </TableCell>
                <TableCell>
                  <Button variant="contained" color="success" size="small" sx={{ mr: 1 }} onClick={() => handleStatusChange(row._id, 'APPROVED')}>
                    Approve
                  </Button>
                  <Button variant="outlined" color="error" size="small" onClick={() => handleStatusChange(row._id, 'REJECTED')}>
                    Reject
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Typography variant="h6" sx={{ mt: 6, mb: 2 }}>Reviewed Applications</Typography>
      <TableContainer component={Paper} elevation={1}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Delivery Radius</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {reviewedRestaurants.map((row) => (
              <TableRow key={row._id}>
                <TableCell>{row.name}</TableCell>
                <TableCell>
                  <Chip 
                    label={row.approvalStatus} 
                    color={row.approvalStatus === 'APPROVED' ? 'success' : 'error'} 
                    size="small" 
                  />
                </TableCell>
                <TableCell>{row.deliveryRadiusKm} km</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};
