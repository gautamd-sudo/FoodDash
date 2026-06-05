import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Divider,
} from '@mui/material';
import { Order } from '@fooddash/types';
import { formatPrice } from '@fooddash/shared';
import { OrderMap } from './OrderMap';

interface OrderDetailsModalProps {
  order: Order | null;
  open: boolean;
  onClose: () => void;
}

export const OrderDetailsModal: React.FC<OrderDetailsModalProps> = ({ order, open, onClose }) => {
  if (!order) return null;

  const driverLocation = (order as any).driverId?.location;
  const customerLocation = (order as any).deliveryAddress?.lat ? { lat: (order as any).deliveryAddress.lat, lng: (order as any).deliveryAddress.lng } : undefined;
  // Mocking restaurant location for now if not available in order
  const restaurantLocation = { lat: 40.7128, lng: -74.0060 };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Order Details #{order.id.slice(0, 8)}</DialogTitle>
      <DialogContent dividers>
        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle2" color="text.secondary">
            Customer Information
          </Typography>
          <Typography variant="body1">Customer ID: {order.customerId}</Typography>
          <Typography variant="body1">Delivery Address: {order.deliveryAddress || 'N/A'}</Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
            Delivery Map & Route
          </Typography>
          <OrderMap 
            driverLocation={driverLocation}
            customerLocation={customerLocation}
            restaurantLocation={restaurantLocation}
          />
        </Box>

        {(order as any).driverId && typeof (order as any).driverId === 'object' && (
          <Box sx={{ mb: 2, p: 2, bgcolor: 'primary.50', borderRadius: 2 }}>
            <Typography variant="subtitle2" color="primary.main" sx={{ mb: 1 }}>
              Delivery Driver Assigned
            </Typography>
            <Typography variant="body2">
              <strong>Name:</strong> {(order as any).driverId.firstName} {(order as any).driverId.lastName}
            </Typography>
            <Typography variant="body2">
              <strong>Phone:</strong> {(order as any).driverId.phone || 'N/A'}
            </Typography>
            <Typography variant="body2">
              <strong>Vehicle:</strong> {(order as any).driverId.vehicle || 'Standard'}
            </Typography>
            {/* Real-time Location Block */}
            <Box sx={{ mt: 1, p: 1, bgcolor: 'white', borderRadius: 1, border: '1px solid #e0e0e0' }}>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                Live Status
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                {driverLocation ? 'Approaching Restaurant' : 'On the way'}
              </Typography>
              <Typography variant="caption" color="primary">
                Est. Pickup: {driverLocation ? '5 mins' : 'Calculating...'}
              </Typography>
            </Box>
          </Box>
        )}

        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
            Order Items
          </Typography>
          {order.items.map((item, idx) => (
            <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                  {item.quantity}x {item.name}
                </Typography>
                {item.selectedModifiers?.map((mod, i) => (
                  <Typography key={i} variant="caption" color="text.secondary" sx={{ display: 'block', ml: 2 }}>
                    + {mod.name} ({formatPrice(mod.price)})
                  </Typography>
                ))}
              </Box>
              <Typography variant="body2">{formatPrice(item.basePrice * item.quantity)}</Typography>
            </Box>
          ))}
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box>
          <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
            Pricing Breakdown
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="body2">Subtotal</Typography>
            <Typography variant="body2">{formatPrice(order.subtotal)}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="body2">Delivery Fee</Typography>
            <Typography variant="body2">{formatPrice(order.deliveryFee)}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="body2">Discount</Typography>
            <Typography variant="body2" color="success.main">
              -{formatPrice(order.discountAmount)}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
              Total
            </Typography>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
              {formatPrice(order.total)}
            </Typography>
          </Box>
        </Box>

        {order.specialInstructions && (
          <>
            <Divider sx={{ my: 2 }} />
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                Special Instructions
              </Typography>
              <Typography variant="body2" color="error.main">
                {order.specialInstructions}
              </Typography>
            </Box>
          </>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};
