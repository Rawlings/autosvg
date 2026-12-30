// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  okra: 'produce',
  'turmeric-root': 'produce',
  'ginger-root': 'produce',
  'curry-leaf': 'produce',
  'cardamom-pod': 'produce',
}

export const recipes: Record<string, Recipe> = {
  okra: () => [
    path('M3 21C5.5 18 6 10.5 13 5.5L18.5 11C13.5 18 6.5 21 3 21Z'),
    path('M13 5.5C16.5 4 20 7.5 18.5 11'),
    path('M17.63 6.38L20.5 3.5'),
    path('M3 21C8.5 18 11 12.5 15.8 8.2'),
  ],
  'turmeric-root': (p) => [
    path(
      'M5 13.5C3 13 3 11 4.5 10L12.5 3C14 1.8 16.3 3 16 5C15.8 6.5 14 7.5 13 8.5C15 8 18 7 19 9S17.5 12 15.5 12L10.5 12L7.5 13.5C6.5 14.3 6 14 5 13.5Z',
    ),
    path('M6.09 8.61L9 11.5'),
    path('M10 5.3L13.1 8.4'),
    round(16.5, 17, 4, p),
    round(16.5, 17, 1.5, p),
  ],
  'ginger-root': () => [
    path(
      'M4 15.5C2.5 14 3 11.5 5 11.5S7 12.5 8.5 11.5S8.5 8 8 6.5S8 3 10 3S12.5 5 12.5 7S13 10 14.5 9.5S16.5 5.5 18.5 6S19.5 8.5 20 9.5S21.5 10.5 21.5 12.5S19.5 15 18 15C18.5 17 18 21 14.5 21S11.5 18 9.5 17.5S5.5 17.5 4 15.5Z',
    ),
    path('M7.03 11.9C8 12.8 8.2 14 7.8 15'),
    path('M12.94 9.19C13 10.5 14.3 11 15.5 10.7'),
  ],
  'curry-leaf': () => [
    path('M5 20.5C10 16.5 15 10.5 21 3'),
    path('M9.5 16.5C6.5 17 4 16 3.5 13.5C6.5 12.5 9 14 9.5 16.5Z'),
    path('M9.5 16.5C9 19.5 10.5 21.5 13.5 21.5C14 18.5 12.5 16.5 9.5 16.5Z'),
    path('M14 11.5C11 11.7 8.5 10.5 8.2 7.7C11.2 7.2 13.7 8.7 14 11.5Z'),
    path('M14 11.5C14 14.5 16 16.3 19 16C19 13 17 11 14 11.5Z'),
    path('M18 6.5C15.5 6.3 14 5 14.5 2.7C17 2.5 18.5 4.2 18 6.5Z'),
  ],
  'cardamom-pod': () => [
    path(
      'M17.66 4.63C19.22 9.38 19.26 13.68 16.27 17.08C13.28 20.48 9.8 21.09 7.34 19.37S4.27 14.17 6.44 10.2C8.61 6.22 12.66 4.79 17.66 4.63Z',
    ),
    path('M17.66 4.63C11.76 7.82 7.91 12.45 7.34 19.37'),
    path('M17.66 4.63C16.68 11.26 13.65 16.46 7.34 19.37'),
    path('M16.2 6.7L18.5 3.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  okra: P(4, ['sway'], swing(ALL, [20, 4], 4)),
  'turmeric-root': P(5, ['bounce'], lift([3, 4], [16.5, 21], 1)),
  'ginger-root': P(3, ['bounce'], lift(ALL, [12.31, 21], 1)),
  'curry-leaf': P(6, ['sway'], swing(ALL, [5, 20.5], 5)),
  'cardamom-pod': P(4, ['rattle'], rattle(ALL, [11.91, 11.9], 0.8)),
}
