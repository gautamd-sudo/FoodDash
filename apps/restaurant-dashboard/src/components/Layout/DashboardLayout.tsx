import React from 'react';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Switch,
  FormControlLabel,
  Divider,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ReceiptIcon from '@mui/icons-material/Receipt';
import SoupKitchenIcon from '@mui/icons-material/SoupKitchen';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import HistoryIcon from '@mui/icons-material/History';
import StoreIcon from '@mui/icons-material/Store';
import StarRateIcon from '@mui/icons-material/StarRate';
import SettingsIcon from '@mui/icons-material/Settings';
import { useAppSelector, useAppDispatch } from '../../store';
import { toggleBranchStatus } from '../../store/slices/restaurantSlice';

const drawerWidth = 260;

interface DashboardLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function DashboardLayout({
  children,
  activeTab,
  setActiveTab,
}: DashboardLayoutProps) {
  const branchName = useAppSelector((state) => state.restaurant.branchName);
  const branchStatus = useAppSelector((state) => state.restaurant.branchStatus);
  const dispatch = useAppDispatch();

  const menuItems = [
    { id: 'overview', text: 'Overview', icon: <DashboardIcon /> },
    { id: 'active-orders', text: 'Active Orders', icon: <ReceiptIcon /> },
    { id: 'kitchen-board', text: 'Kitchen Board', icon: <SoupKitchenIcon /> },
    { id: 'kitchen-display', text: 'Kitchen Display', icon: <SoupKitchenIcon /> },
    { id: 'menu-mgmt', text: 'Menu Management', icon: <MenuBookIcon /> },
    { id: 'history', text: 'Order History', icon: <HistoryIcon /> },
    { id: 'ratings', text: 'Reviews', icon: <StarRateIcon /> },
    { id: 'settings', text: 'Settings', icon: <SettingsIcon /> },
  ];

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f9f9fc' }}>
      {/* Sidebar Navigation */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: 'border-box',
            bgcolor: '#ffffff',
            borderRight: '1px solid #bbcbba',
            display: 'flex',
            flexDirection: 'column',
          },
        }}
      >
        {/* Brand Header */}
        <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              bgcolor: '#006d34',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}
          >
            🍔
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#006d34' }}>
            FoodDash
          </Typography>
        </Box>

        {/* Branch Info */}
        <Box sx={{ px: 3, pb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
          <StoreIcon sx={{ color: '#3c4a3d', fontSize: 20 }} />
          <Typography variant="body2" sx={{ fontWeight: 600, color: '#1a1c1e' }}>
            {branchName}
          </Typography>
        </Box>

        <Divider />

        {/* Navigation list */}
        <List sx={{ px: 2, py: 2, flexGrow: 1 }}>
          {menuItems.map((item) => {
            const isSelected = activeTab === item.id;
            return (
              <ListItem key={item.id} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => setActiveTab(item.id)}
                  sx={{
                    borderRadius: 2,
                    bgcolor: isSelected ? 'rgba(0, 109, 52, 0.08)' : 'transparent',
                    color: isSelected ? '#006d34' : '#3c4a3d',
                    '&:hover': {
                      bgcolor: isSelected ? 'rgba(0, 109, 52, 0.12)' : 'rgba(0, 0, 0, 0.04)',
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40, color: isSelected ? '#006d34' : '#6c7b6c' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography sx={{ fontWeight: isSelected ? 600 : 500, fontSize: 14 }}>
                        {item.text}
                      </Typography>
                    }
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        {/* Profile Footer */}
        <Divider />
        <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ bgcolor: '#006d34' }}>M</Avatar>
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
              Manager Profile
            </Typography>
            <Typography variant="caption" color="text.secondary">
              ID: FD-REST-921
            </Typography>
          </Box>
        </Box>
      </Drawer>

      {/* Main Content Outer Container */}
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Top Header Toolbar */}
        <AppBar
          position="static"
          color="inherit"
          elevation={0}
          sx={{
            borderBottom: '1px solid #bbcbba',
            bgcolor: '#ffffff',
            zIndex: (theme) => theme.zIndex.drawer + 1,
          }}
        >
          <Toolbar sx={{ justifyContent: 'space-between', px: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1a1c1e' }}>
              {menuItems.find((m) => m.id === activeTab)?.text || 'Dashboard'}
            </Typography>

            {/* Status Switcher */}
            <FormControlLabel
              control={
                <Switch
                  checked={branchStatus === 'ONLINE'}
                  onChange={() => dispatch(toggleBranchStatus())}
                  color="primary"
                />
              }
              label={
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    color: branchStatus === 'ONLINE' ? '#006d34' : '#ba1a1a',
                  }}
                >
                  Store Status: {branchStatus}
                </Typography>
              }
              sx={{ m: 0 }}
            />
          </Toolbar>
        </AppBar>

        {/* Dynamic Page Rendering */}
        <Box component="main" sx={{ flexGrow: 1, p: 3, position: 'relative' }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
