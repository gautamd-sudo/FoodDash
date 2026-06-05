import React, { useState } from 'react';
import { Box, Typography, Button, TextField, List, ListItem, ListItemText, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Switch, Accordion, AccordionSummary, AccordionDetails, Select, MenuItem, InputLabel, FormControl } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useGetMenuItemsQuery, useCreateMenuItemMutation, useUpdateMenuItemMutation, useDeleteMenuItemMutation } from '../../store/api/menuItemsApi';
import { useGetCategoriesQuery } from '../../store/api/menuCategoriesApi';

export const MenuItemManagementScreen: React.FC<{ restaurantId: string }> = ({ restaurantId }) => {
  const { data: menuItems, isLoading } = useGetMenuItemsQuery(restaurantId);
  const { data: categories } = useGetCategoriesQuery(restaurantId);
  const [createMenuItem] = useCreateMenuItemMutation();
  const [updateMenuItem] = useUpdateMenuItemMutation();
  const [deleteMenuItem] = useDeleteMenuItemMutation();

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [prepTime, setPrepTime] = useState('15');
  const [calories, setCalories] = useState('');
  
  // Example for simple Modifiers array. (In production, would be complex nested state hooks)
  const [variants, setVariants] = useState<any[]>([]);
  const [addons, setAddons] = useState<any[]>([]);

  const handleOpen = (item?: any) => {
    if (item) {
      setEditId(item._id);
      setName(item.name);
      setDescription(item.description);
      setPrice(item.price.toString());
      setCategoryId(item.category);
      setPrepTime(item.preparationTimeMinutes?.toString() || '15');
      setCalories(item.nutritionalInfo?.calories?.toString() || '');
      setVariants(item.variants || []);
      setAddons(item.addons || []);
    } else {
      setEditId(null);
      setName('');
      setDescription('');
      setPrice('');
      setCategoryId('');
      setPrepTime('15');
      setCalories('');
      setVariants([]);
      setAddons([]);
    }
    setOpen(true);
  };

  const handleSave = async () => {
    const payload = {
      restaurantId,
      name,
      description,
      price: Number(price),
      category: categoryId,
      preparationTimeMinutes: Number(prepTime),
      nutritionalInfo: { calories: Number(calories) || undefined },
      variants,
      addons,
    };

    if (editId) {
      await updateMenuItem({ id: editId, data: payload });
    } else {
      await createMenuItem(payload);
    }
    setOpen(false);
  };

  const handleToggleAvailability = async (id: string, isAvailable: boolean) => {
    await updateMenuItem({ id, data: { isAvailable: !isAvailable } });
  };

  if (isLoading) return <Typography>Loading items...</Typography>;

  return (
    <Box sx={{ p: 4, maxWidth: 1000, mx: 'auto' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Menu Items</Typography>
        <Button variant="contained" onClick={() => handleOpen()}>Add Menu Item</Button>
      </Box>

      {categories?.map((cat: any) => (
        <Accordion key={cat._id} defaultExpanded>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">{cat.name}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <List sx={{ width: '100%' }}>
              {menuItems?.filter((m: any) => m.category === cat._id).map((item: any) => (
                <ListItem key={item._id} divider sx={{ opacity: item.isAvailable ? 1 : 0.5 }}>
                  <ListItemText 
                    primary={`${item.name} - $${item.price.toFixed(2)}`} 
                    secondary={`${item.description} | Prep: ${item.preparationTimeMinutes}m`} 
                  />
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Switch 
                      checked={item.isAvailable} 
                      onChange={() => handleToggleAvailability(item._id, item.isAvailable)} 
                      color="primary"
                    />
                    <IconButton onClick={() => handleOpen(item)}><EditIcon color="primary" /></IconButton>
                    <IconButton onClick={() => deleteMenuItem(item._id)}><DeleteIcon color="error" /></IconButton>
                  </Box>
                </ListItem>
              ))}
            </List>
          </AccordionDetails>
        </Accordion>
      ))}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
        <DialogTitle>{editId ? 'Edit Item' : 'New Item'}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mt: 1 }}>
            <TextField label="Item Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <TextField label="Price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
            <FormControl>
              <InputLabel>Category</InputLabel>
              <Select value={categoryId} onChange={(e) => setCategoryId(e.target.value as string)} label="Category">
                {categories?.map((c: any) => <MenuItem key={c._id} value={c._id}>{c.name}</MenuItem>)}
              </Select>
            </FormControl>
            <TextField label="Prep Time (minutes)" type="number" value={prepTime} onChange={(e) => setPrepTime(e.target.value)} />
            <TextField label="Calories" type="number" value={calories} onChange={(e) => setCalories(e.target.value)} />
          </Box>
          <TextField fullWidth label="Description" value={description} onChange={(e) => setDescription(e.target.value)} multiline rows={3} sx={{ mt: 2 }} required />
          
          <Box sx={{ mt: 3, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
            <Typography variant="subtitle2" color="text.secondary">
              Note: Advanced Modifier generation (Variants/Addons) forms would be rendered here recursively binding to ModifierGroup schemas.
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained" disabled={!name || !price || !categoryId}>Save Item</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
