import type { Meta, StoryObj } from '@storybook/react';
import { Card } from '../components/Card/Card';
import { RestaurantCard } from '../components/Card/RestaurantCard';
import { MenuItemCard } from '../components/Card/MenuItemCard';

const meta: Meta<typeof Card> = {
  title: 'Ecosystem/Cards',
  component: Card,
  tags: ['autodocs'],
};

export default meta;

export const DefaultCard: StoryObj<typeof Card> = {
  args: {
    elevation: 1,
    children: (
      <div>
        <h3>General card container</h3>
        <p>This is a standard container styled exactly like our design elevation system.</p>
      </div>
    ),
  },
};

export const Restaurant: StoryObj<typeof RestaurantCard> = {
  render: () => (
    <div style={{ maxWidth: '400px' }}>
      <RestaurantCard
        id="rest-1"
        name="Prime Burger House"
        imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuARsTwC9TpHUVOuL0d11hon5-hWzcRVJR60iq25tkUgo1n4SwFjq_WrSQhciHG3-uox6XBrvXzlyriw5BTsJz9mVOGLU17DF--ioSxbI7l6LgXFhoCPukaaoVUpA7seC--mwEJsTmme59GGbkI3QY5njg_6k5k-JuDCEOyzMBdzOCvyCQRbUgvQQ3Sq1MEqRdX4MVqfN0SwpPRptBFVwXGFUyzT_tkweW_lAkMzDChr_jc3SdlKeo_lhaloMfWFi1etGH9y2SEl6Q2h"
        rating={4.8}
        tags={['Burgers', 'Fast Food']}
        etaText="20-30 min"
        deliveryFeeText="Free Delivery"
      />
    </div>
  ),
};

export const MenuItem: StoryObj<typeof MenuItemCard> = {
  render: () => (
    <div style={{ maxWidth: '500px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <MenuItemCard
        id="menu-1"
        name="Wagyu Classic Burger"
        description="Double melt cheddar cheese, premium wagyu beef, crisp lettuce, brioche bun, house special sauce."
        priceText="$18.00"
        imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuARsTwC9TpHUVOuL0d11hon5-hWzcRVJR60iq25tkUgo1n4SwFjq_WrSQhciHG3-uox6XBrvXzlyriw5BTsJz9mVOGLU17DF--ioSxbI7l6LgXFhoCPukaaoVUpA7seC--mwEJsTmme59GGbkI3QY5njg_6k5k-JuDCEOyzMBdzOCvyCQRbUgvQQ3Sq1MEqRdX4MVqfN0SwpPRptBFVwXGFUyzT_tkweW_lAkMzDChr_jc3SdlKeo_lhaloMfWFi1etGH9y2SEl6Q2h"
        onAddPress={() => alert('Added to cart!')}
      />
      <MenuItemCard
        id="menu-2"
        name="Truffle Loaded Fries"
        description="Crisp shoestring fries tossed in truffle oil and parmesan cheese."
        priceText="$8.50"
        onAddPress={() => alert('Added to cart!')}
      />
    </div>
  ),
};
