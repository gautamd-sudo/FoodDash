import React, { useState, useEffect } from 'react';
import { Box, Typography, TextField, Button, Alert, Paper, Switch, FormControlLabel, Divider } from '@mui/material';
import { useGetRestaurantProfileQuery, useUpdateRestaurantProfileMutation } from '../../store/api/restaurantsApi';

// Note: In a real app, `id` would come from route params or Redux store
// For this demo, we assume the user's restaurant ID is injected or fetched
export const SettingsScreen: React.FC<{ restaurantId: string }> = ({ restaurantId }) => {
  const { data: restaurant, isLoading } = useGetRestaurantProfileQuery(restaurantId);
  const [updateRestaurant, { isLoading: isUpdating }] = useUpdateRestaurantProfileMutation();

  const [isOpen, setIsOpen] = useState(false);
  const [deliveryRadius, setDeliveryRadius] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (restaurant) {
      setIsOpen(restaurant.isOpen);
      setDeliveryRadius(restaurant.deliveryRadiusKm.toString());
      setTaxRate(restaurant.taxSettings?.taxRate.toString() || '0');
    }
  }, [restaurant]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateRestaurant({
        id: restaurantId,
        data: {
          isOpen,
          deliveryRadiusKm: Number(deliveryRadius),
          taxSettings: {
            taxRate: Number(taxRate),
            isTaxInclusive: restaurant.taxSettings?.isTaxInclusive || false,
          }
        }
      }).unwrap();
      setSuccessMsg('Business settings updated successfully!');
    } catch (err) {
      // Handled globally
    }
  };

  if (isLoading) return <Typography>Loading settings...</Typography>;

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>Business Information Settings</Typography>

        {restaurant?.approvalStatus === 'PENDING' && (
          <Alert severity="warning" sx={{ mb: 3 }}>Your restaurant is pending approval. You cannot receive orders yet.</Alert>
        )}
        
        {restaurant?.approvalStatus === 'REJECTED' && (
          <Alert severity="error" sx={{ mb: 3 }}>Your restaurant application was rejected. Please contact support.</Alert>
        )}

        {successMsg && <Alert severity="success" sx={{ mb: 3 }}>{successMsg}</Alert>}

        <form onSubmit={handleSave}>
          <FormControlLabel
            control={<Switch checked={isOpen} onChange={(e) => setIsOpen(e.target.checked)} color="primary" />}
            label="Restaurant Currently Open (Accepting Orders)"
            sx={{ mb: 3 }}
          />

          <Divider sx={{ my: 3 }} />

          <Typography variant="h6" gutterBottom>Delivery & Operations</Typography>
          <TextField fullWidth label="Delivery Radius (Km)" type="number" value={deliveryRadius} onChange={(e) => setDeliveryRadius(e.target.value)} margin="normal" />
          <TextField fullWidth label="Tax Rate (%)" type="number" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} margin="normal" />

          {/* Business Hours would go here as dynamic list of inputs */}

          <Button type="submit" variant="contained" disabled={isUpdating} sx={{ mt: 4 }} size="large">
            {isUpdating ? 'Saving...' : 'Save Settings'}
          </Button>
        </form>
      </Paper>
    </Box>
  );
};
