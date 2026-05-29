import { j as e } from './jsx-runtime-DS8LOgF0.js';
import { S as y, T as g } from './index-D5x8VcWh.js';
const x = ({
    variant: r = 'primary',
    size: a = 'md',
    loading: o = !1,
    disabled: n = !1,
    leftIcon: t,
    rightIcon: l,
    children: s,
    style: i,
    className: d = '',
    ...c
  }) => {
    const u = () => (a === 'sm' ? '6px 12px' : a === 'lg' ? '14px 28px' : '10px 20px'),
      p = () => (a === 'sm' ? '14px' : a === 'lg' ? '18px' : '16px'),
      m = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: g.fontFamily,
        fontSize: p(),
        fontWeight: '600',
        padding: u(),
        borderRadius: y.borderRadius.DEFAULT,
        border: 'none',
        cursor: n || o ? 'not-allowed' : 'pointer',
        transition: 'all 0.15s ease-in-out',
        opacity: n ? 0.6 : 1,
        outline: 'none',
        gap: '8px',
        height: a === 'lg' ? '48px' : '40px',
      },
      f = {
        primary: {
          backgroundColor: 'var(--color-primary-container, #00cc66)',
          color: 'var(--color-on-primary-container, #004f24)',
        },
        secondary: {
          backgroundColor: 'var(--color-surface-container-high, #e8e8ea)',
          color: 'var(--color-on-surface, #1a1c1e)',
        },
        outline: {
          backgroundColor: 'transparent',
          border: '1.5px solid var(--color-outline, #6c7b6c)',
          color: 'var(--color-primary, #006d34)',
        },
        danger: { backgroundColor: 'var(--color-error, #ba1a1a)', color: '#ffffff' },
        ghost: {
          backgroundColor: 'transparent',
          color: 'var(--color-on-surface-variant, #3c4a3d)',
        },
      };
    return e.jsx('button', {
      style: { ...m, ...f[r], ...i },
      disabled: n || o,
      className: `fooddash-btn ${d}`,
      ...c,
      children: o
        ? e.jsx('span', { className: 'spinner', style: v })
        : e.jsxs(e.Fragment, {
            children: [
              t && e.jsx('span', { style: { display: 'inline-flex' }, children: t }),
              s,
              l && e.jsx('span', { style: { display: 'inline-flex' }, children: l }),
            ],
          }),
    });
  },
  v = {
    width: '18px',
    height: '18px',
    border: '2px solid rgba(0,0,0,0.1)',
    borderTopColor: 'currentColor',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  };
if (typeof document < 'u') {
  const r = document.createElement('style');
  ((r.innerHTML = `
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `),
    document.head.appendChild(r));
}
x.__docgenInfo = {
  description: '',
  methods: [],
  displayName: 'Button',
  props: {
    variant: {
      required: !1,
      tsType: {
        name: 'union',
        raw: "'primary' | 'secondary' | 'outline' | 'danger' | 'ghost'",
        elements: [
          { name: 'literal', value: "'primary'" },
          { name: 'literal', value: "'secondary'" },
          { name: 'literal', value: "'outline'" },
          { name: 'literal', value: "'danger'" },
          { name: 'literal', value: "'ghost'" },
        ],
      },
      description: '',
      defaultValue: { value: "'primary'", computed: !1 },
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
    loading: {
      required: !1,
      tsType: { name: 'boolean' },
      description: '',
      defaultValue: { value: 'false', computed: !1 },
    },
    leftIcon: {
      required: !1,
      tsType: { name: 'ReactReactNode', raw: 'React.ReactNode' },
      description: '',
    },
    rightIcon: {
      required: !1,
      tsType: { name: 'ReactReactNode', raw: 'React.ReactNode' },
      description: '',
    },
    disabled: { defaultValue: { value: 'false', computed: !1 }, required: !1 },
    className: { defaultValue: { value: "''", computed: !1 }, required: !1 },
  },
};
export { x as B };
