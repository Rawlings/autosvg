// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  gavel: 'files',
  'law-book': 'files',
  'court-building': 'files',
  'parliament-dome': 'files',
  'ballot-box': 'files',
  'podium-speaker': 'files',
  'official-seal': 'files',
  'wax-seal': 'files',
  'signature-pen': 'files',
}

export const recipes: Record<string, Recipe> = {
  gavel: (p) => [
    poly(
      [
        [12.27, 3.2],
        [15.8, 6.73],
        [8.73, 13.8],
        [5.2, 10.27],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M12.3 10.3L20 18'),
    path('M4 20.5L13 20.5'),
  ],
  'law-book': () => [
    path(
      'M4 19.5L4 4.5C4 3.3 4.8 2.5 6 2.5L20 2.5L20 17.5L6 17.5C4.8 17.5 4 18.3 4 19.5S4.8 21.5 6 21.5L20 21.5L20 17.5',
    ),
    path('M12 5.5L12 14'),
    path('M9.5 14L14.5 14'),
    path('M7.5 7L16.5 7'),
    path('M7.5 7L5.7 11L9.3 11Z'),
    path('M16.5 7L14.7 11L18.3 11Z'),
  ],
  'court-building': () => [
    path('M3 8.5L12 3.5L21 8.5Z'),
    path('M6 11.5L6 17'),
    path('M10 11.5L10 17'),
    path('M14 11.5L14 17'),
    path('M18 11.5L18 17'),
    path('M3 20L21 20'),
  ],
  'parliament-dome': () => [
    path('M12 8L12 2.5L16 2.5L16 5L12 5'),
    path('M6.5 12.5C6.5 9.5 9 8 12 8S17.5 9.5 17.5 12.5'),
    path('M4 12.5L20 12.5'),
    path('M6 12.5L6 18M10 12.5L10 18M14 12.5L14 18M18 12.5L18 18'),
    path('M4 18L20 18'),
    path('M2.5 21L21.5 21'),
  ],
  'ballot-box': (p) => [
    rect(4, 12, 16, 9, R(2, p, 4.5)),
    pline(
      [
        [8, 12],
        [8, 3.5],
        [16, 3.5],
        [16, 12],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [9.8, 7.8],
        [11.4, 9.3],
        [14.3, 6.2],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'podium-speaker': (p) => [
    round(12, 5.5, 2.5, p),
    path('M7.5 13C7.5 10.5 9.5 9.5 12 9.5S16.5 10.5 16.5 13'),
    rect(4.5, 13, 15, 3, R(1, p, 1.5)),
    pline(
      [
        [7, 16],
        [8.5, 21],
        [15.5, 21],
        [17, 16],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'official-seal': () => [
    path(
      'M20.00 12.00Q21.95 14.67 18.93 16.00Q19.28 19.28 16.00 18.93Q14.67 21.95 12.00 20.00Q9.33 21.95 8.00 18.93Q4.72 19.28 5.07 16.00Q2.05 14.67 4.00 12.00Q2.05 9.33 5.07 8.00Q4.72 4.72 8.00 5.07Q9.33 2.05 12.00 4.00Q14.67 2.05 16.00 5.07Q19.28 4.72 18.93 8.00Q21.95 9.33 20.00 12.00z',
    ),
    path('M12 7.8L13.2 10.4L16 10.7L13.9 12.6L14.5 15.4L12 14L9.5 15.4L10.1 12.6L8 10.7L10.8 10.4Z'),
  ],
  'wax-seal': (p) => [
    path(
      'M12 2.5C13.8 2.5 14.5 3.7 16 4.2S18.8 5.2 18.9 6.9C19 8.2 20 9.1 19.8 10.6S18.3 12.6 17.6 13.8S15.6 16.4 13.8 16C12.4 15.7 11.4 16.8 9.8 16.4S7.9 14.5 6.7 13.7S4.1 12 4.3 10.3C4.5 8.9 3.8 7.8 4.8 6.4S7.2 5.3 8.2 4.2S10.2 2.5 12 2.5Z',
    ),
    round(12, 9.5, 3, p),
    path('M7.5 14.5L5.5 20.5L8.5 19.5L10 21.5L11.46 16.35'),
    path('M16.86 14.82L18.5 20.5L15.5 19.5L14 21.5L12.39 16.09'),
  ],
  'signature-pen': (p) => [
    poly(
      [
        [8.5, 15.5],
        [9.5, 11.5],
        [18, 3],
        [21, 6],
        [12.5, 14.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M15.5 5.5L18.5 8.5'),
    path('M3.5 20.5C5 17.5 7 17 7 19S8.5 20.5 10 19.5S12.5 18.5 13 19.5S14.5 20.5 15.5 20.5L20.5 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  gavel: P(3, ['knock'], swing([0, 1], [20, 18], 14)),
  'law-book': P(6, ['lift'], lift(ALL, [12, 21.5], 1)),
  'court-building': P(6, ['rise'], lift([1, 2, 3, 4], [12, 17], 1)),
  'parliament-dome': P(6, ['rise'], lift([0, 1], [12, 12.5], 1)),
  'ballot-box': P(3, ['drop'], lift([1, 2], [12, 12], 1.2)),
  'podium-speaker': P(4, ['bounce'], lift([0, 1], [12, 13], 1)),
  'official-seal': P(2, ['stamp'], pop(ALL, [12, 12], 0.12)),
  'wax-seal': P(4, ['stamp'], press([0, 1, 2, 3], [12.04, 12], 1)),
  'signature-pen': P(3, ['write'], rattle([0, 1], [8.5, 15.5], 1)),
}
