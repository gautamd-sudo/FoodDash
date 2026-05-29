import { j as d } from './jsx-runtime-DS8LOgF0.js';
import { S as s } from './index-D5x8VcWh.js';
const p = ({
  elevation: e = 1,
  borderRadius: a = 'DEFAULT',
  children: r,
  style: l,
  className: o = '',
  ...t
}) => {
  const n = () =>
      e === 0
        ? 'none'
        : e === 2
          ? '0px 12px 24px rgba(0, 0, 0, 0.12)'
          : '0px 2px 4px rgba(0, 0, 0, 0.05)',
    u = () => '1px solid var(--color-outline-variant, #bbcbba)',
    i = {
      backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
      borderRadius: s.borderRadius[a],
      border: u(),
      boxShadow: n(),
      padding: '16px',
      boxSizing: 'border-box',
      ...l,
    };
  return d.jsx('div', { style: i, className: o, ...t, children: r });
};
p.__docgenInfo = {
  description: '',
  methods: [],
  displayName: 'Card',
  props: {
    elevation: {
      required: !1,
      tsType: {
        name: 'union',
        raw: '0 | 1 | 2',
        elements: [
          { name: 'literal', value: '0' },
          { name: 'literal', value: '1' },
          { name: 'literal', value: '2' },
        ],
      },
      description: '',
      defaultValue: { value: '1', computed: !1 },
    },
    borderRadius: {
      required: !1,
      tsType: {
        name: 'union',
        raw: "'DEFAULT' | 'md' | 'lg' | 'full'",
        elements: [
          { name: 'literal', value: "'DEFAULT'" },
          { name: 'literal', value: "'md'" },
          { name: 'literal', value: "'lg'" },
          { name: 'literal', value: "'full'" },
        ],
      },
      description: '',
      defaultValue: { value: "'DEFAULT'", computed: !1 },
    },
    className: { defaultValue: { value: "''", computed: !1 }, required: !1 },
  },
};
export { p as C };
