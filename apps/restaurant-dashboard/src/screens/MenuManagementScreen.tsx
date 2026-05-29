import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Switch,
  FormControlLabel,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  Divider,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import { useAppSelector, useAppDispatch } from '../store';
import { toggleMenuItemAvailability, updateMenuItemPrice } from '../store/slices/restaurantSlice';
import { formatPrice } from '@fooddash/shared';

export default function MenuManagementScreen() {
  const menuItems = useAppSelector((state) => state.restaurant.menuItems);
  const dispatch = useAppDispatch();

  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [newPrice, setNewPrice] = useState('');

  const categories = Array.from(new Set(menuItems.map((item) => item.category)));

  const handleCategoryChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveCategoryIdx(newValue);
  };

  const handleOpenEdit = (item: any) => {
    setEditingItem(item);
    setNewPrice((item.price / 100).toFixed(2)); // Format from cents to decimal
  };

  const handleCloseEdit = () => {
    setEditingItem(null);
  };

  const handleSavePrice = () => {
    if (editingItem && newPrice) {
      const priceCents = Math.round(parseFloat(newPrice) * 100);
      dispatch(updateMenuItemPrice({ id: editingItem.id, price: priceCents }));
      setEditingItem(null);
    }
  };

  const filteredItems = menuItems.filter((item) => item.category === categories[activeCategoryIdx]);

  return (
    <Box>
      {/* Category Tabs */}
      <Tabs
        value={activeCategoryIdx}
        onChange={handleCategoryChange}
        textColor="primary"
        indicatorColor="primary"
        variant="scrollable"
        scrollButtons="auto"
        sx={{ borderBottom: '1px solid #bbcbba', mb: 4 }}
      >
        {categories.map((cat, idx) => (
          <Tab key={idx} label={cat} sx={{ fontWeight: 'bold' }} />
        ))}
      </Tabs>

      {/* Items Grid List */}
      <Grid container spacing={3}>
        {filteredItems.map((item) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.id}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                opacity: item.isAvailable ? 1 : 0.75,
              }}
            >
              <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                {/* Item Details */}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    mb: 1.5,
                  }}
                >
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 'bold', color: ColorsLightPrimary(item.isAvailable) }}
                  >
                    {item.name}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#006d34' }}>
                    {formatPrice(item.price)}
                  </Typography>
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1, mb: 3 }}>
                  {item.description}
                </Typography>

                <Divider sx={{ my: 2 }} />

                {/* Stock Switch and Price Editor Trigger */}
                <Box
                  sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <FormControlLabel
                    control={
                      <Switch
                        checked={item.isAvailable}
                        onChange={() => dispatch(toggleMenuItemAvailability(item.id))}
                        color="primary"
                        size="small"
                      />
                    }
                    label={
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {item.isAvailable ? 'In Stock' : 'Out of Stock'}
                      </Typography>
                    }
                  />

                  <Button
                    onClick={() => handleOpenEdit(item)}
                    variant="text"
                    startIcon={<EditIcon />}
                    size="small"
                    sx={{ color: '#006d34' }}
                  >
                    Edit Price
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Edit Price Modal Dialog */}
      <Dialog open={editingItem !== null} onClose={handleCloseEdit} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 'bold' }}>Edit Item Price</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Adjust pricing for <span style={{ fontWeight: 'bold' }}>{editingItem?.name}</span>.
          </Typography>
          <TextField
            autoFocus
            margin="dense"
            label="Price ($)"
            type="number"
            fullWidth
            variant="outlined"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
            slotProps={{ htmlInput: { step: '0.01' } }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2.5 }}>
          <Button onClick={handleCloseEdit} variant="outlined" color="inherit">
            Cancel
          </Button>
          <Button onClick={handleSavePrice} variant="contained" color="primary">
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

// Inline helper for item text opacity based on availability
function ColorsLightPrimary(isAvailable: boolean) {
  return isAvailable ? '#1a1c1e' : '#6c7b6c';
}
