// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'potato-harvester': 'agriculture',
  'cotton-picker': 'agriculture',
  'rice-transplanter': 'agriculture',
  tedder: 'agriculture',
  'mower-conditioner': 'agriculture',
  'bale-spear': 'agriculture',
  furrow: 'agriculture',
  'hop-field': 'agriculture',
  'sorghum-head': 'agriculture',
  'millet-head': 'agriculture',
}

export const recipes: Record<string, Recipe> = {
  'potato-harvester': (p) => [
    poly(
      [
        [11, 6],
        [21.5, 6],
        [20, 13.5],
        [12.5, 13.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M2.5 18L11.39 7.92'),
    path('M5.5 20L12.21 12.06'),
    round(16.5, 18.5, 2.5, p),
    round(9, 19.5, 1.5, p),
    round(4.5, 5, 1.5, p),
  ],
  'cotton-picker': (p) => [
    poly(
      [
        [10, 3.5],
        [21, 3.5],
        [20, 10.5],
        [11, 10.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [7, 10.5],
        [21, 10.5],
        [21, 14.5],
        [7, 14.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(18, 17.5, 3, p),
    round(9.5, 18.5, 2, p),
    path('M7 12L3.5 12'),
    path('M7 13.5L3.5 16'),
  ],
  'rice-transplanter': (p) => [
    poly(
      [
        [13, 3],
        [21, 8],
        [17, 14],
        [9, 9],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M17 5.5L13 11.5'),
    round(5.5, 12.5, 3, p),
    path('M8.5 12.5L11.69 10.69'),
    path('M7 21.5V19L5 17M7 19L9 17'),
    path('M16 21.5V19L14 17M16 19L18 17'),
    path('M2.5 21.5L21 21.5'),
  ],
  tedder: (p) => [
    round(7, 16, 1.5, p),
    round(17, 16, 1.5, p),
    path('M7 14.5L7 12M8.3 16.8L10.3 18M5.7 16.8L3.7 18M8.3 15.2L10.3 14M5.7 15.2L3.7 14M7 17.5L7 20'),
    path('M17 14.5L17 12M18.3 16.8L20.3 18M15.7 16.8L13.7 18M18.3 15.2L20.3 14M15.7 15.2L13.7 14M17 17.5L17 20'),
    pline(
      [
        [7, 12],
        [7, 8],
        [17, 8],
        [17, 12],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 8L12 4'),
  ],
  'mower-conditioner': (p) => [
    path('M3 13.5C3 8 8 6 14 6H16V13.5z'),
    path('M16 9L21.5 4.5'),
    round(7, 17.5, 2, p),
    round(12.5, 17.5, 2, p),
    path('M19 20V14.5M19 20L17.5 16M19 20L21 15.5'),
  ],
  'bale-spear': (p) => [round(14, 10.5, 7.5, p), round(14, 10.5, 2.5, p), path('M3 15.5L17 15.5'), path('M3 6L3 20.5')],
  furrow: () => [
    path('M2.5 8L21.5 8'),
    path('M8 8C8 2.5 16 2.5 16 8'),
    path('M9.5 11L3 17'),
    path('M11 11L8.5 20'),
    path('M13 11L15.5 20'),
    path('M14.5 11L21 17'),
  ],
  'hop-field': () => [
    path('M2.5 3.5L21.5 3.5'),
    path('M4 3.5L4 21'),
    path('M20 3.5L20 21'),
    path('M12 3.5L12 8'),
    path(
      'M12 8C15 8 16.5 10 15.5 11.5C17 12.5 17 14.5 15.5 15.5C15.5 17.5 14 19 12 20C10 19 8.5 17.5 8.5 15.5C7 14.5 7 12.5 8.5 11.5C7.5 10 9 8 12 8z',
    ),
    path('M8.5 11.5C10 13 11 13 12 12C13 13 14 13 15.5 11.5'),
    path('M8.5 15.5C10 17 11 17 12 16C13 17 14 17 15.5 15.5'),
  ],
  'sorghum-head': () => [
    path(
      'M13 15C9 15 8 12 9 10C7.5 8 9 5.5 10.5 5.5C10.5 3 12 2.5 13 2.5C14 2.5 15.5 3 15.5 5.5C17 5.5 18.5 8 17 10C18 12 17 15 13 15Z',
    ),
    path('M13 15L13 21.5'),
    path('M13 20C12 17 9 16 6 16.5'),
    dot(13, 6.5),
    dot(11.5, 10),
    dot(14.5, 10),
  ],
  'millet-head': () => [
    path(
      'M12 2.5C14 2.5 15 4 14.5 5C16 5.5 16.5 8 15 8.5C16.5 9.5 16.5 11.5 15 12C15.5 14 14 15.5 12 15.5C10 15.5 8.5 14 9 12C7.5 11.5 7.5 9.5 9 8.5C7.5 8 8 5.5 9.5 5C9 4 10 2.5 12 2.5z',
    ),
    path('M12 15.5L12 20.5'),
    path('M12 6L12 12'),
    path('M12 20.5C13 18 16 16.5 19 16.5'),
    path('M17 5L19.5 3.5'),
    path('M17.5 10L20 9'),
    path('M7 5L4.5 3.5'),
    path('M6.5 10L4 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'potato-harvester': P(6, ['rattle'], rattle(ALL, [11.83, 21], 0.8)),
  'cotton-picker': P(6, ['rattle'], rattle(ALL, [12.25, 20.5], 0.8)),
  'rice-transplanter': P(7, ['lift'], lift([0, 1], [15, 3.36], 1)),
  tedder: P(6, ['swing'], swing([0, 2], [7, 16], 25), swing([1, 3], [17, 16], -25)),
  'mower-conditioner': P(5, ['rattle'], rattle(ALL, [12.25, 20], 0.8)),
  'bale-spear': P(4, ['lift'], lift(ALL, [12.25, 20.5], 1)),
  furrow: P(6, ['pop'], pop(1, [12, 8], 0.15)),
  'hop-field': P(7, ['swing'], swing([3, 4, 5, 6], [12, 3.5], 8)),
  'sorghum-head': P(6, ['swing'], swing(ALL, [11.81, 21.5], 6)),
  'millet-head': P(8, ['swing'], swing(ALL, [12, 20.5], 6)),
}
