import { j as e } from './jsx-runtime-DS8LOgF0.js';
import { r as I } from './index-BXjX_wEA.js';
import { T as M, S as V } from './index-D5x8VcWh.js';
import { T as g, H as F } from './Typography-CP2NmiDf.js';
import { B as x } from './Button-D4JKI1kY.js';
import { C as G } from './Card-DwadRajH.js';
const W = (t) =>
    ({
      PENDING: 'Incoming',
      ACCEPTED: 'Accepted',
      PREPARING: 'Preparing',
      READY: 'Ready',
      ASSIGNED: 'Assigned',
      ARRIVED_MERCHANT: 'Arrived at Restaurant',
      PICKED_UP: 'Out for Delivery',
      ARRIVED_CUSTOMER: 'Arrived at Customer',
      DELIVERED: 'Delivered',
      CANCELLED: 'Cancelled',
    })[t] ?? t,
  z = (t) =>
    ({
      PENDING: { bg: '#fff5e6', text: '#a33800', border: '#ffdbce' },
      ACCEPTED: { bg: '#eefcf3', text: '#006d34', border: '#bbcbba' },
      PREPARING: { bg: '#fff5e6', text: '#a33800', border: '#ffdbce' },
      READY: { bg: '#eefcf3', text: '#006d34', border: '#bbcbba' },
      ASSIGNED: { bg: '#f0f4f8', text: '#004f24', border: '#b8c8d8' },
      ARRIVED_MERCHANT: { bg: '#f0f4f8', text: '#004f24', border: '#b8c8d8' },
      PICKED_UP: { bg: '#eefcf3', text: '#006d34', border: '#bbcbba' },
      ARRIVED_CUSTOMER: { bg: '#eefcf3', text: '#006d34', border: '#bbcbba' },
      DELIVERED: { bg: '#eefcf3', text: '#006d34', border: '#bbcbba' },
      CANCELLED: { bg: '#fff0f0', text: '#ba1a1a', border: '#ffdad6' },
    })[t] ?? { bg: '#f9f9fc', text: '#1a1c1e', border: '#dadadc' },
  k = ({
    backgroundColor: t = 'var(--color-surface-container-high, #e8e8ea)',
    textColor: r = 'var(--color-on-surface, #1a1c1e)',
    borderColor: a = 'transparent',
    children: n,
    style: o,
    className: s = '',
    ...i
  }) => {
    const d = {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '4px 8px',
      borderRadius: V.borderRadius.full,
      fontSize: '12px',
      fontWeight: '500',
      fontFamily: M.fontFamily,
      backgroundColor: t,
      color: r,
      border: a !== 'transparent' ? `1px solid ${a}` : 'none',
      lineHeight: '1',
      ...o,
    };
    return e.jsx('span', { style: d, className: s, ...i, children: n });
  },
  l = ({ status: t, ...r }) => {
    const a = z(t),
      n = W(t);
    return e.jsx(k, {
      backgroundColor: a.bg,
      textColor: a.text,
      borderColor: a.border,
      ...r,
      children: n,
    });
  };
k.__docgenInfo = {
  description: '',
  methods: [],
  displayName: 'Badge',
  props: {
    backgroundColor: {
      required: !1,
      tsType: { name: 'string' },
      description: '',
      defaultValue: { value: "'var(--color-surface-container-high, #e8e8ea)'", computed: !1 },
    },
    textColor: {
      required: !1,
      tsType: { name: 'string' },
      description: '',
      defaultValue: { value: "'var(--color-on-surface, #1a1c1e)'", computed: !1 },
    },
    borderColor: {
      required: !1,
      tsType: { name: 'string' },
      description: '',
      defaultValue: { value: "'transparent'", computed: !1 },
    },
    className: { defaultValue: { value: "''", computed: !1 }, required: !1 },
  },
};
l.__docgenInfo = {
  description: '',
  methods: [],
  displayName: 'StatusBadge',
  props: { status: { required: !0, tsType: { name: 'string' }, description: '' } },
};
const c = ({ variant: t = 'rect', width: r, height: a, style: n, className: o = '', ...s }) => {
  const i = () => (t === 'circle' ? '50%' : t === 'text' ? '4px' : '8px'),
    d = () => ({
      width: r || '100%',
      height: a || (t === 'text' ? '16px' : '100px'),
      borderRadius: i(),
      backgroundColor: 'var(--color-surface-container-high, #e8e8ea)',
      backgroundImage:
        'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0) 100%)',
      backgroundSize: '200% 100%',
      animation: 'shimmer 1.5s infinite',
      ...n,
    });
  return e.jsx('div', { style: d(), className: o, ...s });
};
if (typeof document < 'u') {
  const t = document.createElement('style');
  ((t.innerHTML = `
    @keyframes shimmer {
      from { background-position: 100% 0; }
      to { background-position: -100% 0; }
    }
  `),
    document.head.appendChild(t));
}
c.__docgenInfo = {
  description: '',
  methods: [],
  displayName: 'Skeleton',
  props: {
    variant: {
      required: !1,
      tsType: {
        name: 'union',
        raw: "'circle' | 'rect' | 'text'",
        elements: [
          { name: 'literal', value: "'circle'" },
          { name: 'literal', value: "'rect'" },
          { name: 'literal', value: "'text'" },
        ],
      },
      description: '',
      defaultValue: { value: "'rect'", computed: !1 },
    },
    width: {
      required: !1,
      tsType: {
        name: 'union',
        raw: 'string | number',
        elements: [{ name: 'string' }, { name: 'number' }],
      },
      description: '',
    },
    height: {
      required: !1,
      tsType: {
        name: 'union',
        raw: 'string | number',
        elements: [{ name: 'string' }, { name: 'number' }],
      },
      description: '',
    },
    className: { defaultValue: { value: "''", computed: !1 }, required: !1 },
  },
};
const N = ({
  title: t,
  description: r,
  icon: a = 'inbox',
  actionLabel: n,
  onActionClick: o,
  style: s,
}) => {
  const i = {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '48px 24px',
      backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
      borderRadius: '12px',
      border: '1.5px dashed var(--color-outline-variant, #bbcbba)',
      boxSizing: 'border-box',
      maxWidth: '500px',
      margin: '0 auto',
      ...s,
    },
    d = {
      width: '64px',
      height: '64px',
      borderRadius: '50%',
      backgroundColor: 'var(--color-surface-container-high, #e8e8ea)',
      color: 'var(--color-on-surface-variant, #3c4a3d)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '16px',
    };
  return e.jsxs('div', {
    style: i,
    children: [
      e.jsx('div', {
        style: d,
        children: e.jsx('span', {
          className: 'material-symbols-outlined',
          style: { fontSize: '32px' },
          children: a,
        }),
      }),
      e.jsx(g, { variant: 'headline-sm', as: 'h3', style: { marginBottom: '8px' }, children: t }),
      e.jsx(g, {
        variant: 'body-sm',
        style: {
          color: 'var(--color-on-surface-variant)',
          marginBottom: '24px',
          maxWidth: '320px',
        },
        children: r,
      }),
      n && o && e.jsx(x, { onClick: o, size: 'md', children: n }),
    ],
  });
};
N.__docgenInfo = {
  description: '',
  methods: [],
  displayName: 'EmptyState',
  props: {
    title: { required: !0, tsType: { name: 'string' }, description: '' },
    description: { required: !0, tsType: { name: 'string' }, description: '' },
    icon: {
      required: !1,
      tsType: { name: 'string' },
      description: '',
      defaultValue: { value: "'inbox'", computed: !1 },
    },
    actionLabel: { required: !1, tsType: { name: 'string' }, description: '' },
    onActionClick: {
      required: !1,
      tsType: {
        name: 'signature',
        type: 'function',
        raw: '() => void',
        signature: { arguments: [], return: { name: 'void' } },
      },
      description: '',
    },
    style: {
      required: !1,
      tsType: { name: 'ReactCSSProperties', raw: 'React.CSSProperties' },
      description: '',
    },
  },
};
const T = ({ isOpen: t, onClose: r, title: a, children: n, footer: o, size: s = 'md' }) => {
  if (
    (I.useEffect(
      () => (
        t ? (document.body.style.overflow = 'hidden') : (document.body.style.overflow = 'unset'),
        () => {
          document.body.style.overflow = 'unset';
        }
      ),
      [t],
    ),
    !t)
  )
    return null;
  const i = {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1e3,
    },
    B = {
      width: '90%',
      maxWidth: s === 'sm' ? '400px' : s === 'lg' ? '800px' : '600px',
      display: 'flex',
      flexDirection: 'column',
      padding: 0,
      overflow: 'hidden',
    },
    P = {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px 24px',
      borderBottom: '1px solid var(--color-outline-variant, #bbcbba)',
    },
    O = {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontSize: '24px',
      color: 'var(--color-on-surface-variant)',
      padding: 0,
    },
    q = { padding: '24px', maxHeight: '70vh', overflowY: 'auto' },
    L = {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '12px',
      padding: '16px 24px',
      borderTop: '1px solid var(--color-outline-variant, #bbcbba)',
      backgroundColor: 'var(--color-surface-container-low)',
    };
  return e.jsx('div', {
    style: i,
    onClick: r,
    children: e.jsxs(G, {
      elevation: 2,
      style: B,
      onClick: (_) => _.stopPropagation(),
      children: [
        e.jsxs('div', {
          style: P,
          children: [
            a ? e.jsx(F, { children: a }) : e.jsx('div', {}),
            e.jsx('button', {
              style: O,
              onClick: r,
              children: e.jsx('span', {
                className: 'material-symbols-outlined',
                children: 'close',
              }),
            }),
          ],
        }),
        e.jsx('div', { style: q, children: n }),
        o && e.jsx('div', { style: L, children: o }),
      ],
    }),
  });
};
T.__docgenInfo = {
  description: '',
  methods: [],
  displayName: 'Modal',
  props: {
    isOpen: { required: !0, tsType: { name: 'boolean' }, description: '' },
    onClose: {
      required: !0,
      tsType: {
        name: 'signature',
        type: 'function',
        raw: '() => void',
        signature: { arguments: [], return: { name: 'void' } },
      },
      description: '',
    },
    title: { required: !1, tsType: { name: 'string' }, description: '' },
    children: {
      required: !0,
      tsType: { name: 'ReactReactNode', raw: 'React.ReactNode' },
      description: '',
    },
    footer: {
      required: !1,
      tsType: { name: 'ReactReactNode', raw: 'React.ReactNode' },
      description: '',
    },
    size: {
      required: !1,
      tsType: {
        name: 'union',
        raw: "'sm' | 'md' | 'lg'",
        elements: [
          { name: 'literal', value: "'sm'" },
          { name: 'literal', value: "'md'" },
          { name: 'literal', value: "'lg'" },
        ],
      },
      description: '',
      defaultValue: { value: "'md'", computed: !1 },
    },
  },
};
const Q = { title: 'Ecosystem/Feedback & Overlays', tags: ['autodocs'] },
  p = {
    render: () =>
      e.jsxs('div', {
        style: { display: 'flex', gap: '8px', flexWrap: 'wrap' },
        children: [
          e.jsx(l, { status: 'PENDING' }),
          e.jsx(l, { status: 'PREPARING' }),
          e.jsx(l, { status: 'READY' }),
          e.jsx(l, { status: 'DELIVERED' }),
          e.jsx(l, { status: 'CANCELLED' }),
        ],
      }),
  },
  u = {
    render: () =>
      e.jsxs('div', {
        style: { width: '300px', display: 'flex', flexDirection: 'column', gap: '12px' },
        children: [
          e.jsxs('div', {
            style: { display: 'flex', gap: '12px', alignItems: 'center' },
            children: [
              e.jsx(c, { variant: 'circle', width: 48, height: 48 }),
              e.jsxs('div', {
                style: { flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' },
                children: [
                  e.jsx(c, { variant: 'text', width: '60%', height: 16 }),
                  e.jsx(c, { variant: 'text', width: '40%', height: 12 }),
                ],
              }),
            ],
          }),
          e.jsx(c, { variant: 'rect', width: '100%', height: 150 }),
        ],
      }),
  },
  f = {
    render: () =>
      e.jsx(N, {
        title: 'No Active Orders',
        description:
          "You don't have any incoming or preparing orders at the moment. Active orders will appear here automatically.",
        icon: 'receipt',
        actionLabel: 'Refresh dashboard',
        onActionClick: () => alert('Refreshing...'),
      }),
  },
  m = {
    render: () => {
      const [t, r] = I.useState(!1);
      return e.jsxs('div', {
        children: [
          e.jsx(x, { onClick: () => r(!0), children: 'Open Order Details Modal' }),
          e.jsx(T, {
            isOpen: t,
            onClose: () => r(!1),
            title: 'Order #FD-8921 Details',
            footer: e.jsxs(e.Fragment, {
              children: [
                e.jsx(x, { variant: 'outline', onClick: () => r(!1), children: 'Close' }),
                e.jsx(x, {
                  variant: 'primary',
                  onClick: () => alert('Order accepted!'),
                  children: 'Accept Order',
                }),
              ],
            }),
            children: e.jsxs('div', {
              children: [
                e.jsxs('p', {
                  children: [e.jsx('strong', { children: 'Customer:' }), ' Alex Sterling'],
                }),
                e.jsxs('p', {
                  children: [
                    e.jsx('strong', { children: 'Address:' }),
                    ' 123 Pine St, San Francisco, CA',
                  ],
                }),
                e.jsx('hr', {
                  style: { border: 'none', borderBottom: '1px solid #eee', margin: '16px 0' },
                }),
                e.jsx('p', { children: '2x Wagyu Classic Burger ($36.00)' }),
                e.jsx('p', { children: '1x Truffle Loaded Fries ($8.50)' }),
              ],
            }),
          }),
        ],
      });
    },
  };
var b, h, y;
p.parameters = {
  ...p.parameters,
  docs: {
    ...((b = p.parameters) == null ? void 0 : b.docs),
    source: {
      originalSource: `{
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  }}>
      <StatusBadge status="PENDING" />
      <StatusBadge status="PREPARING" />
      <StatusBadge status="READY" />
      <StatusBadge status="DELIVERED" />
      <StatusBadge status="CANCELLED" />
    </div>
}`,
      ...((y = (h = p.parameters) == null ? void 0 : h.docs) == null ? void 0 : y.source),
    },
  },
};
var v, C, E;
u.parameters = {
  ...u.parameters,
  docs: {
    ...((v = u.parameters) == null ? void 0 : v.docs),
    source: {
      originalSource: `{
  render: () => <div style={{
    width: '300px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  }}>
      <div style={{
      display: 'flex',
      gap: '12px',
      alignItems: 'center'
    }}>
        <Skeleton variant="circle" width={48} height={48} />
        <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
      }}>
          <Skeleton variant="text" width="60%" height={16} />
          <Skeleton variant="text" width="40%" height={12} />
        </div>
      </div>
      <Skeleton variant="rect" width="100%" height={150} />
    </div>
}`,
      ...((E = (C = u.parameters) == null ? void 0 : C.docs) == null ? void 0 : E.source),
    },
  },
};
var S, j, R;
f.parameters = {
  ...f.parameters,
  docs: {
    ...((S = f.parameters) == null ? void 0 : S.docs),
    source: {
      originalSource: `{
  render: () => <EmptyState title="No Active Orders" description="You don't have any incoming or preparing orders at the moment. Active orders will appear here automatically." icon="receipt" actionLabel="Refresh dashboard" onActionClick={() => alert('Refreshing...')} />
}`,
      ...((R = (j = f.parameters) == null ? void 0 : j.docs) == null ? void 0 : R.source),
    },
  },
};
var D, A, w;
m.parameters = {
  ...m.parameters,
  docs: {
    ...((D = m.parameters) == null ? void 0 : D.docs),
    source: {
      originalSource: `{
  render: () => {
    const [open, setOpen] = useState(false);
    return <div>
        <Button onClick={() => setOpen(true)}>Open Order Details Modal</Button>
        <Modal isOpen={open} onClose={() => setOpen(false)} title="Order #FD-8921 Details" footer={<>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Close
              </Button>
              <Button variant="primary" onClick={() => alert('Order accepted!')}>
                Accept Order
              </Button>
            </>}>
          <div>
            <p><strong>Customer:</strong> Alex Sterling</p>
            <p><strong>Address:</strong> 123 Pine St, San Francisco, CA</p>
            <hr style={{
            border: 'none',
            borderBottom: '1px solid #eee',
            margin: '16px 0'
          }} />
            <p>2x Wagyu Classic Burger ($36.00)</p>
            <p>1x Truffle Loaded Fries ($8.50)</p>
          </div>
        </Modal>
      </div>;
  }
}`,
      ...((w = (A = m.parameters) == null ? void 0 : A.docs) == null ? void 0 : w.source),
    },
  },
};
const X = ['Badges', 'Skeletons', 'Empty', 'InteractiveModal'];
export {
  p as Badges,
  f as Empty,
  m as InteractiveModal,
  u as Skeletons,
  X as __namedExportsOrder,
  Q as default,
};
