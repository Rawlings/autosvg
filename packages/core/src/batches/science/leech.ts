// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  leech: 'science',
  tick: 'science',
  mosquito: 'science',
  grasshopper: 'science',
  'praying-mantis': 'science',
  'stick-insect': 'science',
  scorpion: 'science',
  centipede: 'science',
  millipede: 'science',
}

export const recipes: Record<string, Recipe> = {
  leech: () => [
    path(
      'M4 6.5C4 4 8 3.5 9 5.5C12 11.5 12 13.5 16 13.5C20 13.5 21 20.5 16 20.5C8 20.5 7 14.5 6 11C5.5 8.5 4 8.5 4 6.5Z',
    ),
    path('M10.27 8.14L7 10'),
    path('M12.26 11.93L9 14.5'),
    path('M15.06 13.45L13.5 18.5'),
  ],
  tick: () => [
    path('M12 7C16 7 18 10 18 14S15.5 21 12 21S6 18 6 14S8 7 12 7Z'),
    path('M10 7.3C10 0.8 14 0.8 14 7.3'),
    path(
      'M6.54 10.72L4 9.5L3 7M6 14L3 14L2.5 12M6.95 17.92L4 19L3.5 21M17.46 10.72L20 9.5L21 7M18 14L21 14L21.5 12M17.05 17.92L20 19L20.5 21',
    ),
  ],
  mosquito: (p) => [
    round(7, 10, 2, p),
    path('M8.8 11C11.3 10 17.3 12 19.5 17C15.5 18 9.8 16 8.8 11Z'),
    path('M10 9.5C11 5.5 15 3 19.5 3.5C18.5 7.5 15 10 10 9.5Z'),
    path('M5.59 11.41L3 18'),
    path('M9.23 12.4L6.5 16L7.5 20.5M11.5 15L12.5 17.5L11.5 20.5M14.5 11.5L17.5 10L20 14'),
    path('M5.6 8.6L3.5 5'),
  ],
  grasshopper: (p) => [
    path('M3 13c0-3 2-4 5-4 5 0 9 2 13 6-4 1-8 1-13 1-3 0-5 0-5-3z'),
    pline(
      [
        [11, 13],
        [16, 4.5],
        [18.5, 20],
        [21.5, 20],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [7.5, 16],
        [6, 20],
        [3.5, 20],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 16L13 20'),
    path('M6.04 9.18C6.5 6 8 4 11 3.5'),
    dot(6, 12.5),
  ],
  'praying-mantis': (p) => [
    poly(
      [
        [3.5, 3.5],
        [9, 4],
        [6, 7.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M6.03 7.15L11.5 14C15.5 14 19.5 17 21 21C17 21.5 12 19 11.5 14'),
    pline(
      [
        [8.63, 10.6],
        [13, 10.5],
        [13.5, 5.5],
        [16.5, 4],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [11.5, 14],
        [8, 17],
        [8.5, 21],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [14.65, 14.6],
        [17.5, 12],
        [20, 13.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'stick-insect': () => [
    path('M4 20L19 5'),
    path('M19 5L19 2.5M19 5L21.5 5'),
    path('M16 8L11 6.5L9.5 3M16 8L17.5 13L21 14.5'),
    path('M11.5 12.5L7 11L5 7.5M11.5 12.5L13 17L16.5 19'),
    path('M7.5 16.5L3.5 15M7.5 16.5L9 20.5'),
  ],
  scorpion: () => [
    path('M6.5 15C6.5 11 15.5 11 15.5 15S6.5 19 6.5 15Z'),
    path('M15.5 15C19 16 21.5 13 21 9S17.5 2 13.5 3.5'),
    path('M13.5 3.5C12 3.5 10 5 10 7.5C12.5 7.5 14 6 13.5 3.5Z'),
    path('M7 13.5C4.5 12 3.5 10 4.5 8M4.5 8C3 7 3 4.5 5 3.5L5 6L7 4.5C8 6 6.5 8 4.5 8Z'),
    path('M8.5 17.6L6.5 20'),
    path('M11.5 18L11.5 20.5'),
    path('M14 17.4L16.5 20'),
  ],
  centipede: (p) => [
    path('M6 6C10.5 5 11.5 7 11.5 10S13.5 14 15.5 14S18.5 16 18.5 20'),
    round(4.5, 6, 1.5, p),
    path(
      'M8.5 5.5L8.5 3M8.5 5.5L7.5 9M11.5 8L14 6M11.5 8L8.5 10.5M12.5 12L15.5 10.5M12.5 12L9.5 13.5M16 14L18.5 11.5M16 14L13 16.5M18.5 17.5L21.5 17M18.5 17.5L15.5 20',
    ),
  ],
  millipede: (p) => [
    rect(3, 8, 18, 9, R(4.5, p, 4.5)),
    path('M8 8L8 17'),
    path('M12 8L12 17'),
    path('M16 8L16 17'),
    path('M5 16.3L5 20M8 17L8 20M11 17L11 20M14 17L14 20M17 17L17 20M19 16.3L20 19.8'),
    path('M5 8.7L3.5 5M8 8L8.5 4.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  leech: P(4, ['boil'], swing(ALL, [4, 4.27], 8)),
  tick: P(3, ['rattle'], rattle(ALL, [12, 11.71], 0.8)),
  mosquito: P(6, ['lift'], lift(ALL, [11.5, 11.97], 0.8)),
  grasshopper: P(6, ['lift'], lift(ALL, [12.25, 20], 1)),
  'praying-mantis': P(5, ['swing'], swing(2, [8.63, 10.6], 10)),
  'stick-insect': P(5, ['swing'], swing(ALL, [12.5, 11.5], 5)),
  scorpion: P(7, ['rattle'], press([1, 2], [21.06, 15.19], 1)),
  centipede: P(3, ['boil'], swing(ALL, [12.25, 11.5], 6)),
  millipede: P(6, ['boil'], rattle(ALL, [12, 20], 0.8)),
}
