import React, { useState } from 'react';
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
  Divider,
  Button,
  IconButton,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import StoreIcon from '@mui/icons-material/Store';
import BarChartIcon from '@mui/icons-material/BarChart';
import ExploreIcon from '@mui/icons-material/Explore';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import MenuIcon from '@mui/icons-material/Menu';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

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
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  const menuItems = [
    { id: 'overview', text: 'Global Dashboard', icon: <DashboardIcon /> },
    { id: 'users', text: 'User Management', icon: <PeopleIcon /> },
    { id: 'restaurants', text: 'Restaurants', icon: <StoreIcon /> },
    { id: 'analytics', text: 'Analytics', icon: <BarChartIcon /> },
    { id: 'operations', text: 'Launch Monitoring', icon: <ExploreIcon /> },
    { id: 'promotions', text: 'Promotions', icon: <LocalOfferIcon /> },
    { id: 'support', text: 'Support Tickets', icon: <SupportAgentIcon /> },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    if (!isDesktop) setMobileOpen(false);
  };

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            bgcolor: '#1a1c1e',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
          }}
        >
          🛡️
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1a1c1e' }}>
          FoodDash Admin
        </Typography>
      </Box>

      <Divider />

      <List sx={{ px: 2, py: 2, flexGrow: 1 }}>
        {menuItems.map((item) => {
          const isSelected = activeTab === item.id;
          return (
            <ListItem key={item.id} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => handleNavClick(item.id)}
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

      <Divider />
      <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar sx={{ bgcolor: '#a33800' }}>AD</Avatar>
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
            System Admin
          </Typography>
          <Typography variant="caption" color="text.secondary">
            ID: SYS-001
          </Typography>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f9f9fc' }}>
      <Drawer
        variant={isDesktop ? 'permanent' : 'temporary'}
        open={isDesktop ? true : mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }} // Better open performance on mobile
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: 'border-box',
            bgcolor: '#ffffff',
            borderRight: '1px solid #bbcbba',
          },
        }}
      >
        {drawerContent}
      </Drawer>

      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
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
          <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 3 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              {!isDesktop && (
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  edge="start"
                  onClick={handleDrawerToggle}
                  sx={{ mr: 2, color: '#1a1c1e' }}
                >
                  <MenuIcon />
                </IconButton>
              )}
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 'bold',
                  color: '#1a1c1e',
                  fontSize: { xs: '1.25rem', md: '1.5rem' },
                }}
              >
                {menuItems.find((m) => m.id === activeTab)?.text || 'Dashboard'}
              </Typography>
            </Box>

            <Button
              variant="outlined"
              startIcon={isDesktop ? <FileDownloadIcon /> : null}
              sx={{
                color: '#006d34',
                borderColor: '#006d34',
                minWidth: { xs: 'auto', md: '64px' },
              }}
            >
              {isDesktop ? 'Export Data CSV' : <FileDownloadIcon />}
            </Button>
          </Toolbar>
        </AppBar>

        <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 3 }, overflowY: 'auto' }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
