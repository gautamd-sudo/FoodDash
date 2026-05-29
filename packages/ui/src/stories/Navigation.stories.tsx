import type { Meta, StoryObj } from '@storybook/react';
import { SideNavBar } from '../components/Navigation/SideNavBar';
import { BottomNavBar } from '../components/Navigation/BottomNavBar';
import { TopAppBar } from '../components/Navigation/TopAppBar';

const meta: Meta = {
  title: 'Ecosystem/Navigation',
  tags: ['autodocs'],
};

export default meta;

export const SideNavigation: StoryObj<typeof SideNavBar> = {
  render: () => (
    <div style={{ height: '500px', transform: 'scale(0.9)', transformOrigin: 'left top' }}>
      <SideNavBar
        activeId="orders"
        items={[
          { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
          { id: 'orders', label: 'Order Management', icon: 'receipt_long' },
          { id: 'menu', label: 'Menu Catalog', icon: 'restaurant' },
          { id: 'settings', label: 'Settings', icon: 'settings' },
        ]}
        user={{
          name: 'Alex Rivera',
          role: 'Global Director',
          avatarUrl:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuBhyl7ujrxED1J2ipTZZyC_MjoAqIOrBnfVDKxaVUjVlartP3rFSRnhs1bhGdRRaAvhqZvEi7bs8sikvvlU7baxiCDWDQYy0eEPoTOr_kBJYOzwtixcIf6f8t5S4b-nRk021z-MVRLoC2beI-KCUZOOkf3Wr183dKtaoZRnh9BaFxXjG2uaZT62ou_bZeYbYCBzmYUicxOYNR-YBEIso_B1JT73tzP_w82BZzSJK-fXaLWp7OBdJ2kJ3vMuGP5BAfJyrAtudCGEDtY5',
        }}
      />
    </div>
  ),
};

export const MobileTopBar: StoryObj<typeof TopAppBar> = {
  render: () => (
    <div style={{ maxWidth: '375px', border: '1px solid #eee' }}>
      <TopAppBar title="Checkout" />
    </div>
  ),
};

export const MobileBottomBar: StoryObj<typeof BottomNavBar> = {
  render: () => (
    <div
      style={{ maxWidth: '375px', height: '100px', position: 'relative', border: '1px solid #eee' }}
    >
      <BottomNavBar
        activeId="home"
        items={[
          { id: 'home', label: 'Home', icon: 'home' },
          { id: 'orders', label: 'Orders', icon: 'receipt_long' },
          { id: 'profile', label: 'Profile', icon: 'person' },
        ]}
      />
    </div>
  ),
};
