import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  useGetPromotionsQuery,
  useCreatePromotionMutation,
  useDisablePromotionMutation,
} from '../store/api/promotionsApi';

export default function PromotionsManagementScreen() {
  const { data: promotions, isLoading } = useGetPromotionsQuery();
  const [createPromotion] = useCreatePromotionMutation();
  const [disablePromotion] = useDisablePromotionMutation();

  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    code: '',
    title: '',
    description: '',
    type: 'PERCENTAGE',
    value: '',
    minOrderAmount: '',
    maxDiscount: '',
    totalUsageLimit: '',
    perUserLimit: '',
  });

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setFormData({
      code: '',
      title: '',
      description: '',
      type: 'PERCENTAGE',
      value: '',
      minOrderAmount: '',
      maxDiscount: '',
      totalUsageLimit: '',
      perUserLimit: '',
    });
  };

  const handleCreate = async () => {
    try {
      await createPromotion({
        ...formData,
        value: Number(formData.value),
        minOrderAmount: formData.minOrderAmount ? Number(formData.minOrderAmount) : undefined,
        maxDiscount: formData.maxDiscount ? Number(formData.maxDiscount) : undefined,
        totalUsageLimit: formData.totalUsageLimit ? Number(formData.totalUsageLimit) : undefined,
        perUserLimit: formData.perUserLimit ? Number(formData.perUserLimit) : undefined,
      } as any).unwrap();
      handleClose();
    } catch (err: any) {
      alert(err?.data?.message || 'Failed to create promotion');
    }
  };

  const handleDisable = async (id: string) => {
    if (window.confirm('Are you sure you want to disable this promo code?')) {
      await disablePromotion(id).unwrap();
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Promotions Management
        </Typography>
        <Button variant="contained" onClick={handleOpen}>
          Create Promotion
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Code</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Value</TableCell>
              <TableCell>Usage</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7} align="center">Loading...</TableCell>
              </TableRow>
            ) : promotions?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">No promotions found</TableCell>
              </TableRow>
            ) : (
              promotions?.map((promo) => (
                <TableRow key={promo._id}>
                  <TableCell>
                    <Typography sx={{ fontWeight: 'bold' }}>{promo.code}</Typography>
                  </TableCell>
                  <TableCell>{promo.title}</TableCell>
                  <TableCell>{promo.type}</TableCell>
                  <TableCell>
                    {promo.type === 'PERCENTAGE'
                      ? `${promo.value}%`
                      : promo.type === 'FIXED_AMOUNT'
                      ? `$${promo.value}`
                      : 'Free'}
                  </TableCell>
                  <TableCell>
                    {promo.currentUsageCount} {promo.totalUsageLimit ? `/ ${promo.totalUsageLimit}` : ''}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={promo.isActive ? 'Active' : 'Disabled'}
                      color={promo.isActive ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {promo.isActive && (
                      <Button color="error" size="small" onClick={() => handleDisable(promo._id)}>
                        Disable
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Create Promotion</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
            <TextField
              label="Promo Code"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
              fullWidth
            />
            <TextField
              label="Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              fullWidth
            />
            <TextField
              label="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              fullWidth
            />
            
            <FormControl fullWidth>
              <InputLabel>Type</InputLabel>
              <Select
                value={formData.type}
                label="Type"
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <MenuItem value="PERCENTAGE">Percentage</MenuItem>
                <MenuItem value="FIXED_AMOUNT">Fixed Amount</MenuItem>
                <MenuItem value="FREE_DELIVERY">Free Delivery</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="Value (Amount or %)"
              type="number"
              value={formData.value}
              onChange={(e) => setFormData({ ...formData, value: e.target.value })}
              fullWidth
            />

            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                label="Min Order Amount"
                type="number"
                value={formData.minOrderAmount}
                onChange={(e) => setFormData({ ...formData, minOrderAmount: e.target.value })}
                fullWidth
              />
              <TextField
                label="Max Discount"
                type="number"
                value={formData.maxDiscount}
                onChange={(e) => setFormData({ ...formData, maxDiscount: e.target.value })}
                fullWidth
              />
            </Box>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                label="Total Usage Limit"
                type="number"
                value={formData.totalUsageLimit}
                onChange={(e) => setFormData({ ...formData, totalUsageLimit: e.target.value })}
                fullWidth
              />
              <TextField
                label="Per User Limit"
                type="number"
                value={formData.perUserLimit}
                onChange={(e) => setFormData({ ...formData, perUserLimit: e.target.value })}
                fullWidth
              />
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleCreate} variant="contained" disabled={!formData.code || !formData.title || !formData.value}>
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
