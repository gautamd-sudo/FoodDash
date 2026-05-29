import { j as r } from './jsx-runtime-DS8LOgF0.js';
import { B as i } from './Button-D4JKI1kY.js';
import './index-BXjX_wEA.js';
import './index-D5x8VcWh.js';
const O = {
    title: 'Ecosystem/Button',
    component: i,
    tags: ['autodocs'],
    argTypes: {
      variant: {
        control: 'select',
        options: ['primary', 'secondary', 'outline', 'danger', 'ghost'],
      },
      size: { control: 'select', options: ['sm', 'md', 'lg'] },
      loading: { control: 'boolean' },
      disabled: { control: 'boolean' },
    },
  },
  a = { args: { variant: 'primary', children: 'Place Order (Start Delivery)' } },
  e = { args: { variant: 'secondary', children: 'Cancel Transaction' } },
  n = { args: { variant: 'outline', children: 'View Details' } },
  s = { args: { variant: 'danger', children: 'Delete Item' } },
  t = {
    render: () =>
      r.jsxs('div', {
        style: { display: 'flex', gap: '8px' },
        children: [
          r.jsx(i, {
            leftIcon: r.jsx('span', {
              className: 'material-symbols-outlined',
              style: { fontSize: '18px' },
              children: 'shopping_cart',
            }),
            children: 'Add to Cart',
          }),
          r.jsx(i, {
            variant: 'outline',
            rightIcon: r.jsx('span', {
              className: 'material-symbols-outlined',
              style: { fontSize: '18px' },
              children: 'arrow_forward',
            }),
            children: 'Continue',
          }),
        ],
      }),
  },
  o = { args: { variant: 'primary', loading: !0, children: 'Saving...' } };
var c, l, d;
a.parameters = {
  ...a.parameters,
  docs: {
    ...((c = a.parameters) == null ? void 0 : c.docs),
    source: {
      originalSource: `{
  args: {
    variant: 'primary',
    children: 'Place Order (Start Delivery)'
  }
}`,
      ...((d = (l = a.parameters) == null ? void 0 : l.docs) == null ? void 0 : d.source),
    },
  },
};
var p, m, u;
e.parameters = {
  ...e.parameters,
  docs: {
    ...((p = e.parameters) == null ? void 0 : p.docs),
    source: {
      originalSource: `{
  args: {
    variant: 'secondary',
    children: 'Cancel Transaction'
  }
}`,
      ...((u = (m = e.parameters) == null ? void 0 : m.docs) == null ? void 0 : u.source),
    },
  },
};
var g, y, h;
n.parameters = {
  ...n.parameters,
  docs: {
    ...((g = n.parameters) == null ? void 0 : g.docs),
    source: {
      originalSource: `{
  args: {
    variant: 'outline',
    children: 'View Details'
  }
}`,
      ...((h = (y = n.parameters) == null ? void 0 : y.docs) == null ? void 0 : h.source),
    },
  },
};
var v, x, S;
s.parameters = {
  ...s.parameters,
  docs: {
    ...((v = s.parameters) == null ? void 0 : v.docs),
    source: {
      originalSource: `{
  args: {
    variant: 'danger',
    children: 'Delete Item'
  }
}`,
      ...((S = (x = s.parameters) == null ? void 0 : x.docs) == null ? void 0 : S.source),
    },
  },
};
var f, D, I;
t.parameters = {
  ...t.parameters,
  docs: {
    ...((f = t.parameters) == null ? void 0 : f.docs),
    source: {
      originalSource: `{
  render: () => <div style={{
    display: 'flex',
    gap: '8px'
  }}>
      <Button leftIcon={<span className="material-symbols-outlined" style={{
      fontSize: '18px'
    }}>
            shopping_cart
          </span>}>
        Add to Cart
      </Button>
      <Button variant="outline" rightIcon={<span className="material-symbols-outlined" style={{
      fontSize: '18px'
    }}>
            arrow_forward
          </span>}>
        Continue
      </Button>
    </div>
}`,
      ...((I = (D = t.parameters) == null ? void 0 : D.docs) == null ? void 0 : I.source),
    },
  },
};
var b, j, B;
o.parameters = {
  ...o.parameters,
  docs: {
    ...((b = o.parameters) == null ? void 0 : b.docs),
    source: {
      originalSource: `{
  args: {
    variant: 'primary',
    loading: true,
    children: 'Saving...'
  }
}`,
      ...((B = (j = o.parameters) == null ? void 0 : j.docs) == null ? void 0 : B.source),
    },
  },
};
const N = ['Primary', 'Secondary', 'Outline', 'Danger', 'WithIcons', 'Loading'];
export {
  s as Danger,
  o as Loading,
  n as Outline,
  a as Primary,
  e as Secondary,
  t as WithIcons,
  N as __namedExportsOrder,
  O as default,
};
