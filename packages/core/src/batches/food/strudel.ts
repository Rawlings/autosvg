// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  strudel: 'food',
  stollen: 'food',
  smorrebrod: 'food',
  'herring-fillet': 'food',
  crispbread: 'food',
  'swedish-meatball-plate': 'food',
  pierogi: 'food',
  borscht: 'food',
  blini: 'food',
  'goulash-pot': 'food',
}

export const recipes: Record<string, Recipe> = {
  strudel: () => [
    path('M7.5 7.5L17.5 7.5C20 7.5 21.5 9.5 21.5 12.5S20 17.5 17.5 17.5L7.5 17.5'),
    path('M2.5 12.5C2.5 9.5 4.5 7.5 7.5 7.5S11.5 9.5 11.5 12.5S10 17.5 7.5 17.5S2.5 15.5 2.5 12.5Z'),
    path('M7 12.5C7 11.5 9 11.5 9 13S6 15 5.5 12.5'),
    path('M13 7.5L15 11.5'),
    path('M17 7.5L19 11.5'),
  ],
  stollen: () => [
    path('M3 16.5C2.5 10 6 5.5 12 5.5S21.5 10 21 16.5C21 18 20 18.5 18.5 18.5L5.5 18.5C4 18.5 3 18 3 16.5Z'),
    path('M6 10C7.5 9 8.5 11 10 10S12.5 11 14 10S16.5 11 18 10'),
    dot(8, 14),
    dot(12.5, 15),
    dot(16.5, 13.5),
  ],
  smorrebrod: (p) => [
    rect(2.5, 15.5, 19, 4.5, R(1.5, p, 2.25)),
    path('M3.5 15.5C3.5 13.5 5.5 13 7 14C8 12.5 10 13 11 14C12.5 12.5 14.5 13 15.5 14C17.5 13 20.5 13 20.5 15.5'),
    path('M5.9 13C6 7 14 7 13.96 13'),
    round(10, 11.5, 1, p),
    path('M13.5 11C13 7 15.5 4.5 19.5 4.5C20 8.5 18 11 13.5 11Z'),
  ],
  'herring-fillet': (p) => [
    path('M2.5 9C8.5 6 14.5 8 17.5 11.5L21.5 8.5C20.5 11 20.5 13 21.5 15.5L17.5 13.5C14 17 7 18 2.5 9Z'),
    pline(
      [
        [8, 9.5],
        [10, 12],
        [7.72, 15.01],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [12.5, 10],
        [14.5, 12],
        [12.5, 14],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  crispbread: (p) => [
    poly(
      [
        [2.18, 7.75],
        [18.68, 3.64],
        [21.82, 16.25],
        [5.32, 20.36],
      ],
      [2, 2, 2, 2],
      p,
    ),
    dot(8, 11),
    dot(12, 10),
    dot(16, 9),
    dot(9, 15),
    dot(13, 14),
    dot(17, 13),
  ],
  'swedish-meatball-plate': (p) => [
    path('M2.5 15L21.5 15C20.5 18 17.5 19.5 12 19.5S3.5 18 2.5 15Z'),
    round(6.5, 12, 3, p),
    round(12.5, 12, 3, p),
    round(17.5, 12.5, 2.5, p),
    path('M12.5 9L12.5 3.5'),
    path('M12.5 3.5L18 3.5L18 7L12.5 7Z'),
  ],
  pierogi: () => [
    path('M2.5 16C2.5 10 6.5 6 12 6S21.5 10 21.5 16C21.5 17 20.5 18 19.5 18L4.5 18C3.5 18 2.5 17 2.5 16Z'),
    path('M6 15C6.5 11.5 9 9.5 12 9.5S17.5 11.5 18 15'),
    path('M3.81 10.62L6.75 12.63'),
    path('M12 6L12 8'),
    path('M20.19 10.62L17.25 12.63'),
  ],
  borscht: (p) => [
    path('M3 11.5L21 11.5C21 17 17 21 12 21S3 17 3 11.5Z'),
    path('M8 11.5C8 8.5 10 7.5 11.5 8.5S14.5 8.5 15 11.5'),
    path('M14.09 9.52L19.11 4.45'),
    round(20, 4, 1, p),
    path('M7 15c2 2 3-1 5 0s3 2 5 0'),
  ],
  blini: (p) => [
    path('M3 13.5C3 11.5 6.5 10 12 10S21 11.5 21 13.5S17.5 17 12 17S3 15.5 3 13.5Z'),
    path('M3 13.5L3 16.5C3 18.5 6.5 20 12 20S21 18.5 21 16.5L21 13.5'),
    path(
      'M8 12.5C7 10.5 9 9.5 10.5 9.5C10.5 7.5 12 6.5 13.5 4.5C13.5 6.5 16 7.5 15.5 9.5C17 9.5 17.5 11 16 12.5C14.5 14 9.5 14 8 12.5Z',
    ),
    round(6.5, 5, 1, p),
  ],
  'goulash-pot': () => [
    path('M8.5 12L15.5 12C16.5 15.5 15 18.5 12 18.5S7.5 15.5 8.5 12Z'),
    path('M8.5 12C8.5 8 15.5 8 15.5 12'),
    path('M2.5 21.5L12 2.5'),
    path('M21.5 21.5L12 2.5'),
    path('M12 2.5L12 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  strudel: P(5, ['rattle'], rattle(ALL, [12, 12.5], 1)),
  stollen: P(5, ['rattle'], rattle(ALL, [12, 12], 1)),
  smorrebrod: P(5, ['lift'], lift([2, 3, 4], [12.74, 13], 1)),
  'herring-fillet': P(3, ['swing'], swing(ALL, [2.5, 11.78], 6)),
  crispbread: P(7, ['rattle'], rattle(ALL, [12, 12], 1)),
  'swedish-meatball-plate': P(6, ['press'], press([4, 5], [15.25, 9], 1)),
  pierogi: P(5, ['rattle'], rattle(ALL, [12, 12], 1)),
  borscht: P(5, ['boil'], rattle(4, [12, 15.47], 0.8)),
  blini: P(4, ['lift'], lift([2, 3], [11.2, 13.63], 1.5)),
  'goulash-pot': P(5, ['swing'], swing([0, 1, 4], [12, 2.5], 8)),
}
