import { j as e } from './jsx-runtime-DS8LOgF0.js';
import { T as l } from './Typography-CP2NmiDf.js';
import './index-BXjX_wEA.js';
import './index-D5x8VcWh.js';
const B = ({
  activeId: t,
  items: i,
  brandName: n = 'Appetite Logic',
  brandSubtitle: s = 'Enterprise Admin',
  user: r,
}) => {
  const a = {
      width: '240px',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
      borderRight: '1px solid var(--color-outline-variant, #bbcbba)',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 0px',
      boxSizing: 'border-box',
      zIndex: 100,
    },
    R = {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '0 20px',
      marginBottom: '32px',
    },
    I = {
      width: '32px',
      height: '32px',
      backgroundColor: 'var(--color-primary, #006d34)',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#ffffff',
    },
    T = { flex: 1, padding: '0 8px', display: 'flex', flexDirection: 'column', gap: '4px' },
    k = (o) => ({
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '10px 16px',
      borderRadius: '8px',
      textDecoration: 'none',
      cursor: 'pointer',
      transition: 'all 0.15s ease',
      backgroundColor: o ? 'var(--color-surface-container-high, #e8e8ea)' : 'transparent',
      color: o ? 'var(--color-primary, #006d34)' : 'var(--color-on-surface-variant, #3c4a3d)',
      fontWeight: o ? '700' : '500',
      borderRight: o ? '4px solid var(--color-primary, #006d34)' : 'none',
    }),
    N = {
      padding: '16px 20px 0 20px',
      borderTop: '1px solid var(--color-outline-variant, #bbcbba)',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    x = {
      width: '36px',
      height: '36px',
      borderRadius: '50%',
      backgroundColor: 'var(--color-surface-container-high)',
      objectFit: 'cover',
    };
  return e.jsxs('aside', {
    style: a,
    children: [
      e.jsxs('div', {
        style: R,
        children: [
          e.jsx('div', {
            style: I,
            children: e.jsx('span', {
              className: 'material-symbols-outlined',
              style: { fontSize: '20px' },
              children: 'restaurant',
            }),
          }),
          e.jsxs('div', {
            children: [
              e.jsx(l, {
                variant: 'label-md',
                as: 'span',
                style: { color: 'var(--color-primary)', fontWeight: 'bold' },
                children: n,
              }),
              e.jsx('div', {
                style: {
                  fontSize: '11px',
                  color: 'var(--color-on-surface-variant)',
                  marginTop: '2px',
                },
                children: s,
              }),
            ],
          }),
        ],
      }),
      e.jsx('nav', {
        style: T,
        children: i.map((o) => {
          const w = o.id === t;
          return e.jsxs(
            'div',
            {
              style: k(w),
              onClick: o.onClick,
              children: [
                e.jsx('span', { className: 'material-symbols-outlined', children: o.icon }),
                e.jsx(l, {
                  variant: 'label-md',
                  as: 'span',
                  style: { color: 'inherit', fontWeight: 'inherit' },
                  children: o.label,
                }),
              ],
            },
            o.id,
          );
        }),
      }),
      r &&
        e.jsxs('div', {
          style: N,
          children: [
            r.avatarUrl
              ? e.jsx('img', { src: r.avatarUrl, alt: r.name, style: x })
              : e.jsx('div', {
                  style: {
                    ...x,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#e2e2e5',
                  },
                  children: e.jsx('span', {
                    className: 'material-symbols-outlined',
                    children: 'person',
                  }),
                }),
            e.jsxs('div', {
              style: { overflow: 'hidden' },
              children: [
                e.jsx(l, {
                  variant: 'label-md',
                  as: 'p',
                  style: {
                    fontSize: '13px',
                    margin: 0,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  },
                  children: r.name,
                }),
                e.jsx('div', {
                  style: {
                    fontSize: '11px',
                    color: 'var(--color-on-surface-variant)',
                    marginTop: '2px',
                  },
                  children: r.role,
                }),
              ],
            }),
          ],
        }),
    ],
  });
};
B.__docgenInfo = {
  description: '',
  methods: [],
  displayName: 'SideNavBar',
  props: {
    activeId: { required: !0, tsType: { name: 'string' }, description: '' },
    items: {
      required: !0,
      tsType: { name: 'Array', elements: [{ name: 'NavItem' }], raw: 'NavItem[]' },
      description: '',
    },
    brandName: {
      required: !1,
      tsType: { name: 'string' },
      description: '',
      defaultValue: { value: "'Appetite Logic'", computed: !1 },
    },
    brandSubtitle: {
      required: !1,
      tsType: { name: 'string' },
      description: '',
      defaultValue: { value: "'Enterprise Admin'", computed: !1 },
    },
    user: {
      required: !1,
      tsType: {
        name: 'signature',
        type: 'object',
        raw: `{
  name: string;
  role: string;
  avatarUrl?: string;
}`,
        signature: {
          properties: [
            { key: 'name', value: { name: 'string', required: !0 } },
            { key: 'role', value: { name: 'string', required: !0 } },
            { key: 'avatarUrl', value: { name: 'string', required: !1 } },
          ],
        },
      },
      description: '',
    },
  },
};
const S = ({ activeId: t, items: i }) => {
  const n = {
      position: 'fixed',
      bottom: 0,
      left: 0,
      width: '100%',
      height: '64px',
      backgroundColor: 'var(--color-surface, #f9f9fc)',
      borderTop: '1px solid var(--color-outline-variant, #bbcbba)',
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      padding: '4px 16px 12px 16px',
      boxSizing: 'border-box',
      boxShadow: '0px -2px 10px rgba(0,0,0,0.05)',
      zIndex: 100,
    },
    s = (r) => ({
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      color: r ? 'var(--color-primary, #006d34)' : 'var(--color-on-surface-variant, #3c4a3d)',
      padding: '6px 16px',
      borderRadius: '16px',
      backgroundColor: r
        ? 'var(--color-primary-container, rgba(0, 204, 102, 0.15))'
        : 'transparent',
      transition: 'all 0.15s ease',
    });
  return e.jsx('nav', {
    style: n,
    children: i.map((r) => {
      const a = r.id === t;
      return e.jsxs(
        'button',
        {
          style: s(a),
          onClick: r.onClick,
          children: [
            e.jsx('span', {
              className: 'material-symbols-outlined',
              style: { fontSize: '24px' },
              children: r.icon,
            }),
            e.jsx(l, {
              variant: 'label-sm',
              as: 'span',
              style: { color: 'inherit', marginTop: '2px', fontWeight: a ? '600' : '500' },
              children: r.label,
            }),
          ],
        },
        r.id,
      );
    }),
  });
};
S.__docgenInfo = {
  description: '',
  methods: [],
  displayName: 'BottomNavBar',
  props: {
    activeId: { required: !0, tsType: { name: 'string' }, description: '' },
    items: {
      required: !0,
      tsType: { name: 'Array', elements: [{ name: 'BottomNavItem' }], raw: 'BottomNavItem[]' },
      description: '',
    },
  },
};
const C = ({ title: t = 'FoodDash', leftAction: i, rightAction: n, style: s }) => {
  const r = {
      width: '100%',
      height: '56px',
      backgroundColor: 'var(--color-surface, #f9f9fc)',
      borderBottom: '1px solid var(--color-outline-variant, #bbcbba)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 16px',
      boxSizing: 'border-box',
      position: 'sticky',
      top: 0,
      zIndex: 90,
      ...s,
    },
    a = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      color: 'var(--color-primary, #006d34)',
    };
  return e.jsxs('header', {
    style: r,
    children: [
      e.jsx('div', {
        style: a,
        children:
          i ||
          e.jsx('span', {
            className: 'material-symbols-outlined',
            style: { fontSize: '24px' },
            children: 'menu',
          }),
      }),
      e.jsx(l, {
        variant: 'headline-sm',
        as: 'h1',
        style: { color: 'var(--color-primary)', fontWeight: 'bold' },
        children: t,
      }),
      e.jsx('div', {
        style: a,
        children:
          n ||
          e.jsx('div', {
            style: {
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-surface-container-high)',
              overflow: 'hidden',
            },
            children: e.jsx('span', {
              className: 'material-symbols-outlined',
              style: { fontSize: '32px', color: 'var(--color-on-surface-variant)' },
              children: 'account_circle',
            }),
          }),
      }),
    ],
  });
};
C.__docgenInfo = {
  description: '',
  methods: [],
  displayName: 'TopAppBar',
  props: {
    title: {
      required: !1,
      tsType: { name: 'string' },
      description: '',
      defaultValue: { value: "'FoodDash'", computed: !1 },
    },
    leftAction: {
      required: !1,
      tsType: { name: 'ReactReactNode', raw: 'React.ReactNode' },
      description: '',
    },
    rightAction: {
      required: !1,
      tsType: { name: 'ReactReactNode', raw: 'React.ReactNode' },
      description: '',
    },
    style: {
      required: !1,
      tsType: { name: 'ReactCSSProperties', raw: 'React.CSSProperties' },
      description: '',
    },
  },
};
const D = { title: 'Ecosystem/Navigation', tags: ['autodocs'] },
  d = {
    render: () =>
      e.jsx('div', {
        style: { height: '500px', transform: 'scale(0.9)', transformOrigin: 'left top' },
        children: e.jsx(B, {
          activeId: 'orders',
          items: [
            { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
            { id: 'orders', label: 'Order Management', icon: 'receipt_long' },
            { id: 'menu', label: 'Menu Catalog', icon: 'restaurant' },
            { id: 'settings', label: 'Settings', icon: 'settings' },
          ],
          user: {
            name: 'Alex Rivera',
            role: 'Global Director',
            avatarUrl:
              'https://lh3.googleusercontent.com/aida-public/AB6AXuBhyl7ujrxED1J2ipTZZyC_MjoAqIOrBnfVDKxaVUjVlartP3rFSRnhs1bhGdRRaAvhqZvEi7bs8sikvvlU7baxiCDWDQYy0eEPoTOr_kBJYOzwtixcIf6f8t5S4b-nRk021z-MVRLoC2beI-KCUZOOkf3Wr183dKtaoZRnh9BaFxXjG2uaZT62ou_bZeYbYCBzmYUicxOYNR-YBEIso_B1JT73tzP_w82BZzSJK-fXaLWp7OBdJ2kJ3vMuGP5BAfJyrAtudCGEDtY5',
          },
        }),
      }),
  },
  c = {
    render: () =>
      e.jsx('div', {
        style: { maxWidth: '375px', border: '1px solid #eee' },
        children: e.jsx(C, { title: 'Checkout' }),
      }),
  },
  p = {
    render: () =>
      e.jsx('div', {
        style: {
          maxWidth: '375px',
          height: '100px',
          position: 'relative',
          border: '1px solid #eee',
        },
        children: e.jsx(S, {
          activeId: 'home',
          items: [
            { id: 'home', label: 'Home', icon: 'home' },
            { id: 'orders', label: 'Orders', icon: 'receipt_long' },
            { id: 'profile', label: 'Profile', icon: 'person' },
          ],
        }),
      }),
  };
var m, u, h;
d.parameters = {
  ...d.parameters,
  docs: {
    ...((m = d.parameters) == null ? void 0 : m.docs),
    source: {
      originalSource: `{
  render: () => <div style={{
    height: '500px',
    transform: 'scale(0.9)',
    transformOrigin: 'left top'
  }}>
      <SideNavBar activeId="orders" items={[{
      id: 'dashboard',
      label: 'Dashboard',
      icon: 'dashboard'
    }, {
      id: 'orders',
      label: 'Order Management',
      icon: 'receipt_long'
    }, {
      id: 'menu',
      label: 'Menu Catalog',
      icon: 'restaurant'
    }, {
      id: 'settings',
      label: 'Settings',
      icon: 'settings'
    }]} user={{
      name: 'Alex Rivera',
      role: 'Global Director',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhyl7ujrxED1J2ipTZZyC_MjoAqIOrBnfVDKxaVUjVlartP3rFSRnhs1bhGdRRaAvhqZvEi7bs8sikvvlU7baxiCDWDQYy0eEPoTOr_kBJYOzwtixcIf6f8t5S4b-nRk021z-MVRLoC2beI-KCUZOOkf3Wr183dKtaoZRnh9BaFxXjG2uaZT62ou_bZeYbYCBzmYUicxOYNR-YBEIso_B1JT73tzP_w82BZzSJK-fXaLWp7OBdJ2kJ3vMuGP5BAfJyrAtudCGEDtY5'
    }} />
    </div>
}`,
      ...((h = (u = d.parameters) == null ? void 0 : u.docs) == null ? void 0 : h.source),
    },
  },
};
var b, f, v;
c.parameters = {
  ...c.parameters,
  docs: {
    ...((b = c.parameters) == null ? void 0 : b.docs),
    source: {
      originalSource: `{
  render: () => <div style={{
    maxWidth: '375px',
    border: '1px solid #eee'
  }}>
      <TopAppBar title="Checkout" />
    </div>
}`,
      ...((v = (f = c.parameters) == null ? void 0 : f.docs) == null ? void 0 : v.source),
    },
  },
};
var g, y, j;
p.parameters = {
  ...p.parameters,
  docs: {
    ...((g = p.parameters) == null ? void 0 : g.docs),
    source: {
      originalSource: `{
  render: () => <div style={{
    maxWidth: '375px',
    height: '100px',
    position: 'relative',
    border: '1px solid #eee'
  }}>
      <BottomNavBar activeId="home" items={[{
      id: 'home',
      label: 'Home',
      icon: 'home'
    }, {
      id: 'orders',
      label: 'Orders',
      icon: 'receipt_long'
    }, {
      id: 'profile',
      label: 'Profile',
      icon: 'person'
    }]} />
    </div>
}`,
      ...((j = (y = p.parameters) == null ? void 0 : y.docs) == null ? void 0 : j.source),
    },
  },
};
const q = ['SideNavigation', 'MobileTopBar', 'MobileBottomBar'];
export {
  p as MobileBottomBar,
  c as MobileTopBar,
  d as SideNavigation,
  q as __namedExportsOrder,
  D as default,
};
