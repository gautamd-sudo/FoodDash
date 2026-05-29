import { j as a } from './jsx-runtime-DS8LOgF0.js';
import { T as l } from './index-D5x8VcWh.js';
const n = ({ variant: e, as: t = 'p', children: i, style: r, className: m = '', ...s }) => {
    const o = () =>
        e.startsWith('headline') || e === 'button-lg'
          ? l.weights.bold
          : e.startsWith('label')
            ? l.weights.semibold
            : l.weights.regular,
      d = () => (e === 'headline-xl' || e === 'headline-lg' ? '-0.02em' : 'normal'),
      u = {
        fontFamily: l.fontFamily,
        fontSize: l.sizes[e],
        lineHeight: l.lineHeights[e],
        fontWeight: o(),
        letterSpacing: d(),
        color: 'var(--color-on-surface, #1a1c1e)',
        margin: 0,
      };
    return a.jsx(t, { style: { ...u, ...r }, className: m, ...s, children: i });
  },
  h = (e) => a.jsx(n, { variant: 'headline-md', as: 'h3', ...e });
n.__docgenInfo = {
  description: '',
  methods: [],
  displayName: 'Typography',
  props: {
    variant: {
      required: !0,
      tsType: {
        name: 'union',
        raw: `| 'headline-xl'
| 'headline-lg'
| 'headline-lg-mobile'
| 'headline-md'
| 'headline-sm'
| 'body-lg'
| 'body-md'
| 'body-sm'
| 'label-md'
| 'label-sm'
| 'button-lg'`,
        elements: [
          { name: 'literal', value: "'headline-xl'" },
          { name: 'literal', value: "'headline-lg'" },
          { name: 'literal', value: "'headline-lg-mobile'" },
          { name: 'literal', value: "'headline-md'" },
          { name: 'literal', value: "'headline-sm'" },
          { name: 'literal', value: "'body-lg'" },
          { name: 'literal', value: "'body-md'" },
          { name: 'literal', value: "'body-sm'" },
          { name: 'literal', value: "'label-md'" },
          { name: 'literal', value: "'label-sm'" },
          { name: 'literal', value: "'button-lg'" },
        ],
      },
      description: '',
    },
    as: {
      required: !1,
      tsType: {
        name: 'union',
        raw: "'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'label'",
        elements: [
          { name: 'literal', value: "'h1'" },
          { name: 'literal', value: "'h2'" },
          { name: 'literal', value: "'h3'" },
          { name: 'literal', value: "'h4'" },
          { name: 'literal', value: "'h5'" },
          { name: 'literal', value: "'h6'" },
          { name: 'literal', value: "'p'" },
          { name: 'literal', value: "'span'" },
          { name: 'literal', value: "'label'" },
        ],
      },
      description: '',
      defaultValue: { value: "'p'", computed: !1 },
    },
    className: { defaultValue: { value: "''", computed: !1 }, required: !1 },
  },
};
h.__docgenInfo = { description: '', methods: [], displayName: 'H3' };
export { h as H, n as T };
