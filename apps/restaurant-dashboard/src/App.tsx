import { useState } from 'react';
import { Provider } from 'react-redux';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { store } from './store';
import { theme } from './theme';
import DashboardLayout from './components/Layout/DashboardLayout';
import OverviewScreen from './screens/OverviewScreen';
import ActiveOrdersScreen from './screens/ActiveOrdersScreen';
import KitchenBoardScreen from './screens/KitchenBoardScreen';
import KitchenDisplayScreen from './screens/KitchenDisplayScreen';
import MenuManagementScreen from './screens/MenuManagementScreen';
import OrdersHistoryScreen from './screens/OrdersHistoryScreen';
import { RatingsView } from './views/RatingsView';
import { SettingsView } from './views/SettingsView';
import { useOrderSocket } from './hooks/useOrderSocket';

function AppContent() {
  useOrderSocket();

  const [activeTab, setActiveTab] = useState('overview');

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewScreen />;
      case 'active-orders':
        return <ActiveOrdersScreen />;
      case 'kitchen-board':
        return <KitchenBoardScreen />;
      case 'kitchen-display':
        return <KitchenDisplayScreen />;
      case 'menu-mgmt':
        return <MenuManagementScreen />;
      case 'history':
        return <OrdersHistoryScreen />;
      case 'ratings':
        return <RatingsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <OverviewScreen />;
    }
  };

  return (
    <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderActiveScreen()}
    </DashboardLayout>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppContent />
      </ThemeProvider>
    </Provider>
  );
}
