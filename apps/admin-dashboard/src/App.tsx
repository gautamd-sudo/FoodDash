import { useState } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { Provider } from 'react-redux';
import { store } from './store';
import { theme } from './theme';
import DashboardLayout from './components/Layout/DashboardLayout';
import GlobalDashboardScreen from './screens/GlobalDashboardScreen';
import UserManagementScreen from './screens/UserManagementScreen';
import RestaurantManagementScreen from './screens/RestaurantManagementScreen';
import AnalyticsScreen from './screens/AnalyticsScreen';
import OperationsMonitoringScreen from './screens/OperationsMonitoringScreen';
import PromotionsManagementScreen from './screens/PromotionsManagementScreen';
import SupportDashboardScreen from './screens/SupportDashboardScreen';

function AppContent() {
  const [activeTab, setActiveTab] = useState('overview');

  const renderScreen = () => {
    switch (activeTab) {
      case 'overview':
        return <GlobalDashboardScreen />;
      case 'users':
        return <UserManagementScreen />;
      case 'restaurants':
        return <RestaurantManagementScreen />;
      case 'analytics':
        return <AnalyticsScreen />;
      case 'operations':
        return <OperationsMonitoringScreen />;
      case 'promotions':
        return <PromotionsManagementScreen />;
      case 'support':
        return <SupportDashboardScreen />;
      default:
        return <GlobalDashboardScreen />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
        {renderScreen()}
      </DashboardLayout>
    </ThemeProvider>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
