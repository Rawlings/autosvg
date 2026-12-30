// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dinner-plate': 'tools',
  'cutlery-set': 'tools',
  fork: 'tools',
  spoon: 'tools',
  'table-knife': 'tools',
  'steak-knife': 'tools',
  'chopstick-rest': 'tools',
  'soup-spoon': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'dinner-plate': (p) => [round(12, 12, 9, p), round(12, 12, 5.5, p)],
  'cutlery-set': () => [
    path('M3 3.5v4c0 3 4 3 4 0v-4'),
    path('M5 3.5L5 20.5'),
    path('M12 3.5C13.5 3.5 14.5 5.3 14.5 7.5S13.5 11.5 12 11.5S9.5 9.7 9.5 7.5S10.5 3.5 12 3.5Z'),
    path('M12 11.5L12 20.5'),
    path('M20.5 20.5L20.5 3.5C18.5 4.5 17 7.5 17 11L17 14L20.5 14'),
  ],
  fork: () => [path('M8 3v5.5c0 2.2 1.8 4 4 4s4-1.8 4-4V3'), path('M12 3L12 8.5'), path('M12 12.5L12 21')],
  spoon: () => [
    path('M12 3C14.8 3 16.5 5.5 16.5 8.5S14.5 14 12 14S7.5 11.5 7.5 8.5S9.2 3 12 3Z'),
    path('M12 14L12 21'),
  ],
  'table-knife': () => [
    path('M15 14L9.5 14C9.5 8 11.5 4 15 3Z'),
    path('M12.5 14L12.5 19.75C12.5 20.45 13.05 21 13.75 21S15 20.45 15 19.75L15 14'),
  ],
  'steak-knife': (p) => [
    poly(
      [
        [2.1, 17.36],
        [8.82, 10.65],
        [12.35, 14.18],
        [5.64, 20.9],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path(
      'M8.82 10.65L12.35 7.11C15.18 4.28 18.72 3.58 21.55 4.28L19.21 5.91L19.07 8.17L16.81 8.31L16.67 10.58L14.4 10.72L14.33 12.91L12.71 14.54Z',
    ),
    dot(6, 17),
    dot(8.5, 14.5),
  ],
  'chopstick-rest': () => [
    path('M3.5 19.5C3.5 16 4.5 14 6 14S7.7 15.5 9 15.5S10.5 14 12 14S14.5 16 14.5 19.5Z'),
    path('M6 14L19.5 4.5'),
    path('M12 14L21 8.5'),
  ],
  'soup-spoon': () => [
    path(
      'M3 12L12 12C13.5 12 15 11.3 16 10L18.5 6.2C19.7 4.4 22.3 5.9 21.2 7.9L17 15.5C15.5 18 13.3 19 10 19C6 19 3 16 3 12Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dinner-plate': P(2, ['pop'], pop(ALL, [12, 12], 0.1)),
  'cutlery-set': P(5, ['rattle'], rattle(ALL, [11.75, 20.5], 0.8)),
  fork: P(3, ['swing'], swing(ALL, [12, 21], 8)),
  spoon: P(2, ['swing'], swing(ALL, [12, 21], 8)),
  'table-knife': P(2, ['swing'], swing(ALL, [12.25, 21], 8)),
  'steak-knife': P(4, ['swing'], swing(ALL, [12.24, 12.05], 8)),
  'chopstick-rest': P(3, ['lift'], lift([1, 2], [13.5, 9.25], 1)),
  'soup-spoon': P(1, ['swing'], swing(ALL, [12.23, 19], 6)),
}
