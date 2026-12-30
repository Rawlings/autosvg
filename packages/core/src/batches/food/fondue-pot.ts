// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { dot, path, pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fondue-pot': 'food',
  'raclette-wheel': 'food',
  'fish-and-chips': 'food',
  scone: 'food',
  'shepherds-pie': 'food',
  pasty: 'food',
  'jollof-pot': 'food',
  'injera-basket': 'food',
  'fufu-bowl': 'food',
}

export const recipes: Record<string, Recipe> = {
  'fondue-pot': () => [
    path('M4 8L16 8L16 11.5A5 5 0 0 1 11 16.5L9 16.5A5 5 0 0 1 4 11.5Z'),
    path('M16 9.5L20.5 9.5'),
    path('M5 21.5L7 16'),
    path('M15 21.5L13 16'),
    path('M10 21.5C8 21 8.5 19 10 18C11.5 19 12 21 10 21.5Z'),
    path('M8 8L5 2.5'),
  ],
  'raclette-wheel': (p) => [
    path('M4 12C4 7 7.5 3.5 12 3.5S20 7 20 12Z'),
    path(
      'M4 12L4 15A1.5 1.5 0 0 0 7 15C8.5 15 9 15 10 15.5L10 17.5A1.5 1.5 0 0 0 13 17.5L13 15.5C15 15.5 15 15 16 15L16 16A1.5 1.5 0 0 0 19 16L19 12',
    ),
    round(9, 8.5, 1, p),
    round(14, 7.5, 1.5, p),
    path('M3 20.5L21 20.5'),
  ],
  'fish-and-chips': (p) => [
    path('M4.5 12.5L19.5 12.5L15 21.5L9 21.5Z'),
    path('M5 12.5C3.5 8 4.5 4 7 2.5C10 4.5 11 8.5 10 12.5'),
    pline(
      [
        [12.5, 12.5],
        [12.5, 5.5],
        [14.5, 5.5],
        [14.5, 12.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [16, 12.5],
        [18, 6.5],
        [20, 7.2],
        [18.5, 12.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    dot(7, 6),
  ],
  scone: () => [
    path(
      'M5 20C4 20 3.5 19 4 18L5 14C3.5 13.5 3.5 12 5 11C6 7 8.5 5 12 5S18 7 19 11C20.5 12 20.5 13.5 19 14L20 18C20.5 19 20 20 19 20Z',
    ),
    path('M5 14C6.5 13 7.5 15 9.5 14S12.5 15 14.5 14S17.5 15 19 14'),
    dot(9.5, 9.5),
    dot(14, 8.5),
    dot(9, 17),
    dot(14.5, 17),
  ],
  'shepherds-pie': () => [
    path('M3.5 11L20.5 11L19 17A2 2 0 0 1 17 18.5L7 18.5A2 2 0 0 1 5 17Z'),
    path('M4.5 11C4.5 3.5 19.5 3.5 19.5 11'),
    path('M7.5 8.5C8.3 7.7 9.2 7.7 10 8.5S11.7 9.3 12.5 8.5S14.2 7.7 15 8.5'),
    path('M2.5 13L4 13'),
    path('M20 13L21.5 13'),
  ],
  pasty: () => [
    path(
      'M2.5 17.5C2.5 16 3.5 15 4 14C4 12 5 11 6.5 10.5C7 8.5 8.5 8 10 8C11 6.5 13 6.5 14 8C15.5 8 17 8.5 17.5 10.5C19 11 20 12 20 14C20.5 15 21.5 16 21.5 17.5Z',
    ),
    path('M5.5 17.5C6 13.5 8.5 11.5 12 11.5S18 13.5 18.5 17.5'),
    path('M10 14.5L10.5 15.5'),
    path('M13.5 14.5L14 15.5'),
  ],
  'jollof-pot': () => [
    path('M4 10L20 10L20 17A3 3 0 0 1 17 20L7 20A3 3 0 0 1 4 17Z'),
    path('M2.5 12L4 12'),
    path('M20 12L21.5 12'),
    path('M5 10C6 5 9 4 12 4S18 5 19 10'),
    dot(9, 8),
    dot(12, 6.5),
    dot(15, 8),
  ],
  'injera-basket': (p) => [
    path('M4.5 12.5C9 10.5 10.5 7 11 5L13 5C13.5 7 15 10.5 19.5 12.5Z'),
    round(12, 4, 1, p),
    path('M3 12.5L21 12.5C20.5 15.5 18 17 15 17L9 17C6 17 3.5 15.5 3 12.5Z'),
    path('M9 17L7.5 21L16.5 21L15 17'),
    path('M7.32 10.78L9.7 9.5L12 11L14.3 9.5L16.68 10.78'),
  ],
  'fufu-bowl': () => [
    path('M3 12L21 12C21 17 17 20.5 12 20.5S3 17 3 12Z'),
    path('M6 12C6 7 8.5 4 12 4S18 7 18 12'),
    path('M8.5 8.5C9 7 10 6.5 11 6.3'),
    path('M6 15.5C7.5 16.5 9 15 10.5 16S13 15 14.5 16S16.5 15.5 18 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fondue-pot': P(6, ['boil'], rattle(4, [10, 21.5], 0.8)),
  'raclette-wheel': P(5, ['press'], press(1, [11.5, 12], 1)),
  'fish-and-chips': P(5, ['pop'], pop([1, 2, 3], [12.04, 12.5], 0.1)),
  scone: P(6, ['lift'], lift([0, 1, 2, 3, 4, 5], [12, 20], 1)),
  'shepherds-pie': P(5, ['boil'], rattle([1, 2], [12, 11], 0.8)),
  pasty: P(4, ['rattle'], rattle(ALL, [12, 12.19], 1)),
  'jollof-pot': P(7, ['boil'], rattle([3, 4, 5, 6], [12, 10], 0.8)),
  'injera-basket': P(5, ['lift'], lift([0, 1, 4], [12, 12.5], 1)),
  'fufu-bowl': P(4, ['press'], press([1, 2], [12, 12], 1)),
}
