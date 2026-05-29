import { j as s } from './jsx-runtime-DS8LOgF0.js';
import { r as a } from './index-BXjX_wEA.js';
import { C as r, T as u, S as g, a as f } from './index-D5x8VcWh.js';
const y = a.createContext(void 0),
  i = ({ initialMode: o = 'light', children: l }) => {
    const [e, c] = a.useState(o);
    a.useEffect(() => {
      const t = document.documentElement,
        n = r[e];
      (Object.entries(n).forEach(([p, m]) => {
        const h = `--color-${p.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
        t.style.setProperty(h, m);
      }),
        e === 'dark'
          ? (t.classList.add('dark'), t.classList.remove('light'))
          : (t.classList.add('light'), t.classList.remove('dark')));
    }, [e]);
    const d = { themeMode: e, setThemeMode: c, colors: r[e], spacing: f, shapes: g, typography: u };
    return s.jsx(y.Provider, { value: d, children: l });
  };
i.__docgenInfo = {
  description: '',
  methods: [],
  displayName: 'ThemeProvider',
  props: {
    initialMode: {
      required: !1,
      tsType: {
        name: 'union',
        raw: "'light' | 'dark'",
        elements: [
          { name: 'literal', value: "'light'" },
          { name: 'literal', value: "'dark'" },
        ],
      },
      description: '',
      defaultValue: { value: "'light'", computed: !1 },
    },
    children: {
      required: !0,
      tsType: { name: 'ReactReactNode', raw: 'React.ReactNode' },
      description: '',
    },
  },
};
const T = {
  parameters: { controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } } },
  decorators: [
    (o) =>
      s.jsxs(i, {
        children: [
          s.jsx('link', {
            href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap',
            rel: 'stylesheet',
          }),
          s.jsx('div', { style: { padding: '24px' }, children: s.jsx(o, {}) }),
        ],
      }),
  ],
};
export { T as default };
