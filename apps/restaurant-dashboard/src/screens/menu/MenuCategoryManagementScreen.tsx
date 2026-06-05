import React, { useState } from 'react';
import { Box, Typography, Button, Paper, TextField, List, ListItem, ListItemText, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Switch } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { useGetCategoriesQuery, useCreateCategoryMutation, useUpdateCategoryMutation, useDeleteCategoryMutation, useSortCategoriesMutation } from '../../store/api/menuCategoriesApi';

export const MenuCategoryManagementScreen: React.FC<{ restaurantId: string }> = ({ restaurantId }) => {
  const { data: categories, isLoading } = useGetCategoriesQuery(restaurantId);
  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();
  const [sortCategories] = useSortCategoriesMutation();

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleOpen = (cat?: any) => {
    if (cat) {
      setEditId(cat._id);
      setName(cat.name);
      setDescription(cat.description || '');
    } else {
      setEditId(null);
      setName('');
      setDescription('');
    }
    setOpen(true);
  };

  const handleSave = async () => {
    if (editId) {
      await updateCategory({ id: editId, data: { name, description } });
    } else {
      await createCategory({ restaurantId, name, description, sortOrder: categories?.length || 0, isActive: true });
    }
    setOpen(false);
  };

  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    await updateCategory({ id, data: { isActive: !currentStatus } });
  };

  const handleMove = async (index: number, direction: 'up' | 'down') => {
    if (!categories) return;
    const newCategories = [...categories];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newCategories.length) return;

    // Swap
    const temp = newCategories[index];
    newCategories[index] = newCategories[targetIndex];
    newCategories[targetIndex] = temp;

    // Prepare payload
    const payload = newCategories.map((cat, i) => ({ id: cat._id, sortOrder: i }));
    await sortCategories({ categories: payload });
  };

  if (isLoading) return <Typography>Loading categories...</Typography>;

  return (
    <Box sx={{ p: 4, maxWidth: 800, mx: 'auto' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Menu Categories</Typography>
        <Button variant="contained" onClick={() => handleOpen()}>Add Category</Button>
      </Box>

      <Paper elevation={3}>
        <List>
          {categories?.map((cat, index) => (
            <ListItem key={cat._id} divider sx={{ opacity: cat.isActive ? 1 : 0.5 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', mr: 2 }}>
                <IconButton size="small" disabled={index === 0} onClick={() => handleMove(index, 'up')}><ArrowUpwardIcon fontSize="small"/></IconButton>
                <IconButton size="small" disabled={index === categories.length - 1} onClick={() => handleMove(index, 'down')}><ArrowDownwardIcon fontSize="small"/></IconButton>
              </Box>
              
              <ListItemText 
                primary={cat.name} 
                secondary={cat.description} 
              />

              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Switch 
                  checked={cat.isActive} 
                  onChange={() => handleToggleActive(cat._id, cat.isActive)} 
                  color="success"
                />
                <IconButton onClick={() => handleOpen(cat)}><EditIcon color="primary" /></IconButton>
                <IconButton onClick={() => deleteCategory(cat._id)}><DeleteIcon color="error" /></IconButton>
              </Box>
            </ListItem>
          ))}
        </List>
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{editId ? 'Edit Category' : 'New Category'}</DialogTitle>
        <DialogContent>
          <TextField fullWidth label="Category Name" value={name} onChange={(e) => setName(e.target.value)} margin="normal" required />
          <TextField fullWidth label="Description" value={description} onChange={(e) => setDescription(e.target.value)} margin="normal" multiline rows={3} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained" disabled={!name}>Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
