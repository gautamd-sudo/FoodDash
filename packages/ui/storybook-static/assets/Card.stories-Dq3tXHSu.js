import { j as e } from './jsx-runtime-DS8LOgF0.js';
import { C as y } from './Card-DwadRajH.js';
import { T as t } from './Typography-CP2NmiDf.js';
import { B as f } from './Button-D4JKI1kY.js';
import './index-BXjX_wEA.js';
import './index-D5x8VcWh.js';
const q = ({
  name: s,
  imageUrl: c,
  rating: p,
  tags: i,
  etaText: r,
  deliveryFeeText: a,
  priceRangeText: u = '$$',
  onPress: n,
}) => {
  const m = { cursor: n ? 'pointer' : 'default', overflow: 'hidden', padding: 0, width: '100%' },
    x = {
      position: 'relative',
      width: '100%',
      paddingBottom: '56.25%',
      overflow: 'hidden',
      backgroundColor: 'var(--color-surface-container, #eeeef0)',
    },
    z = {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    R = {
      position: 'absolute',
      top: '12px',
      right: '12px',
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(4px)',
      padding: '4px 8px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
    },
    _ = { color: '#FF9800', fontSize: '16px' },
    B = { padding: '16px' },
    A = {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: '8px',
    },
    U = {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      color: 'var(--color-on-surface-variant, #3c4a3d)',
      fontSize: '14px',
    },
    g = { display: 'flex', alignItems: 'center', gap: '4px' };
  return e.jsxs(y, {
    onClick: n,
    style: m,
    children: [
      e.jsxs('div', {
        style: x,
        children: [
          e.jsx('img', { src: c, alt: s, style: z }),
          e.jsxs('div', {
            style: R,
            children: [
              e.jsx('span', { className: 'material-symbols-outlined', style: _, children: 'star' }),
              e.jsx(t, {
                variant: 'label-md',
                as: 'span',
                style: { color: '#1a1c1e' },
                children: p.toFixed(1),
              }),
            ],
          }),
        ],
      }),
      e.jsxs('div', {
        style: B,
        children: [
          e.jsxs('div', {
            style: A,
            children: [
              e.jsx(t, { variant: 'headline-sm', as: 'h4', children: s }),
              e.jsxs(t, {
                variant: 'body-sm',
                as: 'span',
                style: { color: 'var(--color-on-surface-variant)' },
                children: [u, ' • ', i.slice(0, 2).join(', ')],
              }),
            ],
          }),
          e.jsxs('div', {
            style: U,
            children: [
              e.jsxs('div', {
                style: g,
                children: [
                  e.jsx('span', {
                    className: 'material-symbols-outlined',
                    style: { fontSize: '18px' },
                    children: 'schedule',
                  }),
                  e.jsx('span', { children: r }),
                ],
              }),
              e.jsxs('div', {
                style: g,
                children: [
                  e.jsx('span', {
                    className: 'material-symbols-outlined',
                    style: { fontSize: '18px' },
                    children: 'delivery_dining',
                  }),
                  e.jsx('span', { children: a }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
};
q.__docgenInfo = {
  description: '',
  methods: [],
  displayName: 'RestaurantCard',
  props: {
    id: { required: !0, tsType: { name: 'string' }, description: '' },
    name: { required: !0, tsType: { name: 'string' }, description: '' },
    imageUrl: { required: !0, tsType: { name: 'string' }, description: '' },
    rating: { required: !0, tsType: { name: 'number' }, description: '' },
    tags: {
      required: !0,
      tsType: { name: 'Array', elements: [{ name: 'string' }], raw: 'string[]' },
      description: '',
    },
    etaText: { required: !0, tsType: { name: 'string' }, description: '' },
    deliveryFeeText: { required: !0, tsType: { name: 'string' }, description: '' },
    priceRangeText: {
      required: !1,
      tsType: { name: 'string' },
      description: '',
      defaultValue: { value: "'$$'", computed: !1 },
    },
    onPress: {
      required: !1,
      tsType: {
        name: 'signature',
        type: 'function',
        raw: '() => void',
        signature: { arguments: [], return: { name: 'void' } },
      },
      description: '',
    },
  },
};
const h = ({
  name: s,
  description: c,
  priceText: p,
  imageUrl: i,
  onAddPress: r,
  isAvailable: a = !0,
}) => {
  const u = {
      display: 'flex',
      padding: '16px',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '16px',
      width: '100%',
      opacity: a ? 1 : 0.6,
    },
    n = { flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' },
    m = {
      position: 'relative',
      width: '90px',
      height: '90px',
      borderRadius: '8px',
      overflow: 'hidden',
      backgroundColor: 'var(--color-surface-container, #eeeef0)',
      flexShrink: 0,
    },
    x = { width: '100%', height: '100%', objectFit: 'cover' };
  return e.jsxs(y, {
    style: u,
    children: [
      e.jsxs('div', {
        style: n,
        children: [
          e.jsx(t, { variant: 'label-md', as: 'h4', children: s }),
          e.jsx(t, {
            variant: 'body-sm',
            style: { color: 'var(--color-on-surface-variant)', lineHeight: '18px' },
            children: c,
          }),
          e.jsxs('div', {
            style: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: '8px',
            },
            children: [
              e.jsx(t, {
                variant: 'label-md',
                style: { color: 'var(--color-primary)' },
                children: p,
              }),
              !i && a && r && e.jsx(f, { size: 'sm', onClick: r, children: 'Add' }),
            ],
          }),
        ],
      }),
      i &&
        e.jsxs('div', {
          style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' },
          children: [
            e.jsx('div', { style: m, children: e.jsx('img', { src: i, alt: s, style: x }) }),
            a &&
              r &&
              e.jsx(f, {
                size: 'sm',
                style: { width: '70px', padding: '4px 8px', height: '28px' },
                onClick: r,
                children: 'Add',
              }),
          ],
        }),
    ],
  });
};
h.__docgenInfo = {
  description: '',
  methods: [],
  displayName: 'MenuItemCard',
  props: {
    id: { required: !0, tsType: { name: 'string' }, description: '' },
    name: { required: !0, tsType: { name: 'string' }, description: '' },
    description: { required: !0, tsType: { name: 'string' }, description: '' },
    priceText: { required: !0, tsType: { name: 'string' }, description: '' },
    imageUrl: { required: !1, tsType: { name: 'string' }, description: '' },
    onAddPress: {
      required: !1,
      tsType: {
        name: 'signature',
        type: 'function',
        raw: '() => void',
        signature: { arguments: [], return: { name: 'void' } },
      },
      description: '',
    },
    isAvailable: {
      required: !1,
      tsType: { name: 'boolean' },
      description: '',
      defaultValue: { value: 'true', computed: !1 },
    },
  },
};
const D = { title: 'Ecosystem/Cards', component: y, tags: ['autodocs'] },
  o = {
    args: {
      elevation: 1,
      children: e.jsxs('div', {
        children: [
          e.jsx('h3', { children: 'General card container' }),
          e.jsx('p', {
            children:
              'This is a standard container styled exactly like our design elevation system.',
          }),
        ],
      }),
    },
  },
  d = {
    render: () =>
      e.jsx('div', {
        style: { maxWidth: '400px' },
        children: e.jsx(q, {
          id: 'rest-1',
          name: 'Prime Burger House',
          imageUrl:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuARsTwC9TpHUVOuL0d11hon5-hWzcRVJR60iq25tkUgo1n4SwFjq_WrSQhciHG3-uox6XBrvXzlyriw5BTsJz9mVOGLU17DF--ioSxbI7l6LgXFhoCPukaaoVUpA7seC--mwEJsTmme59GGbkI3QY5njg_6k5k-JuDCEOyzMBdzOCvyCQRbUgvQQ3Sq1MEqRdX4MVqfN0SwpPRptBFVwXGFUyzT_tkweW_lAkMzDChr_jc3SdlKeo_lhaloMfWFi1etGH9y2SEl6Q2h',
          rating: 4.8,
          tags: ['Burgers', 'Fast Food'],
          etaText: '20-30 min',
          deliveryFeeText: 'Free Delivery',
        }),
      }),
  },
  l = {
    render: () =>
      e.jsxs('div', {
        style: { maxWidth: '500px', display: 'flex', flexDirection: 'column', gap: '12px' },
        children: [
          e.jsx(h, {
            id: 'menu-1',
            name: 'Wagyu Classic Burger',
            description:
              'Double melt cheddar cheese, premium wagyu beef, crisp lettuce, brioche bun, house special sauce.',
            priceText: '$18.00',
            imageUrl:
              'https://lh3.googleusercontent.com/aida-public/AB6AXuARsTwC9TpHUVOuL0d11hon5-hWzcRVJR60iq25tkUgo1n4SwFjq_WrSQhciHG3-uox6XBrvXzlyriw5BTsJz9mVOGLU17DF--ioSxbI7l6LgXFhoCPukaaoVUpA7seC--mwEJsTmme59GGbkI3QY5njg_6k5k-JuDCEOyzMBdzOCvyCQRbUgvQQ3Sq1MEqRdX4MVqfN0SwpPRptBFVwXGFUyzT_tkweW_lAkMzDChr_jc3SdlKeo_lhaloMfWFi1etGH9y2SEl6Q2h',
            onAddPress: () => alert('Added to cart!'),
          }),
          e.jsx(h, {
            id: 'menu-2',
            name: 'Truffle Loaded Fries',
            description: 'Crisp shoestring fries tossed in truffle oil and parmesan cheese.',
            priceText: '$8.50',
            onAddPress: () => alert('Added to cart!'),
          }),
        ],
      }),
  };
var v, j, C;
o.parameters = {
  ...o.parameters,
  docs: {
    ...((v = o.parameters) == null ? void 0 : v.docs),
    source: {
      originalSource: `{
  args: {
    elevation: 1,
    children: <div>
        <h3>General card container</h3>
        <p>This is a standard container styled exactly like our design elevation system.</p>
      </div>
  }
}`,
      ...((C = (j = o.parameters) == null ? void 0 : j.docs) == null ? void 0 : C.source),
    },
  },
};
var T, b, S;
d.parameters = {
  ...d.parameters,
  docs: {
    ...((T = d.parameters) == null ? void 0 : T.docs),
    source: {
      originalSource: `{
  render: () => <div style={{
    maxWidth: '400px'
  }}>
      <RestaurantCard id="rest-1" name="Prime Burger House" imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuARsTwC9TpHUVOuL0d11hon5-hWzcRVJR60iq25tkUgo1n4SwFjq_WrSQhciHG3-uox6XBrvXzlyriw5BTsJz9mVOGLU17DF--ioSxbI7l6LgXFhoCPukaaoVUpA7seC--mwEJsTmme59GGbkI3QY5njg_6k5k-JuDCEOyzMBdzOCvyCQRbUgvQQ3Sq1MEqRdX4MVqfN0SwpPRptBFVwXGFUyzT_tkweW_lAkMzDChr_jc3SdlKeo_lhaloMfWFi1etGH9y2SEl6Q2h" rating={4.8} tags={['Burgers', 'Fast Food']} etaText="20-30 min" deliveryFeeText="Free Delivery" />
    </div>
}`,
      ...((S = (b = d.parameters) == null ? void 0 : b.docs) == null ? void 0 : S.source),
    },
  },
};
var w, F, k;
l.parameters = {
  ...l.parameters,
  docs: {
    ...((w = l.parameters) == null ? void 0 : w.docs),
    source: {
      originalSource: `{
  render: () => <div style={{
    maxWidth: '500px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  }}>
      <MenuItemCard id="menu-1" name="Wagyu Classic Burger" description="Double melt cheddar cheese, premium wagyu beef, crisp lettuce, brioche bun, house special sauce." priceText="$18.00" imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuARsTwC9TpHUVOuL0d11hon5-hWzcRVJR60iq25tkUgo1n4SwFjq_WrSQhciHG3-uox6XBrvXzlyriw5BTsJz9mVOGLU17DF--ioSxbI7l6LgXFhoCPukaaoVUpA7seC--mwEJsTmme59GGbkI3QY5njg_6k5k-JuDCEOyzMBdzOCvyCQRbUgvQQ3Sq1MEqRdX4MVqfN0SwpPRptBFVwXGFUyzT_tkweW_lAkMzDChr_jc3SdlKeo_lhaloMfWFi1etGH9y2SEl6Q2h" onAddPress={() => alert('Added to cart!')} />
      <MenuItemCard id="menu-2" name="Truffle Loaded Fries" description="Crisp shoestring fries tossed in truffle oil and parmesan cheese." priceText="$8.50" onAddPress={() => alert('Added to cart!')} />
    </div>
}`,
      ...((k = (F = l.parameters) == null ? void 0 : F.docs) == null ? void 0 : k.source),
    },
  },
};
const W = ['DefaultCard', 'Restaurant', 'MenuItem'];
export { o as DefaultCard, l as MenuItem, d as Restaurant, W as __namedExportsOrder, D as default };
