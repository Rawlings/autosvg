// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'moon-flag': 'space',
  'moon-base': 'space',
  'mars-habitat': 'space',
  'space-greenhouse': 'space',
  'rocket-fuel-tank': 'space',
  'escape-tower': 'space',
  'grid-fin': 'space',
  'landing-legs': 'space',
  'drone-ship': 'space',
  'flying-saucer': 'space',
}

export const recipes: Record<string, Recipe> = {
  'moon-flag': () => [
    path('M6 3.5L6 19.13'),
    path('M6 3.5L20 3.5'),
    path('M20 3.5L20 11.5C17.5 10 15.5 13 13 11.5S8.5 10 6 11.5'),
    path('M2.5 21C5 19 8 18.5 12 18.5S19 19 21.5 21'),
  ],
  'moon-base': (p) => [
    path('M3 20.5L3 18A6 6 0 0 1 15 18L15 20.5Z'),
    path('M14.66 16L19 16A2 2 0 0 1 21 18L21 20.5L15 20.5'),
    rect(7.5, 16.5, 3, 4, R(1, p, 1.5)),
    path('M3 20.5L21 20.5'),
    round(17.5, 7, 3, p),
  ],
  'mars-habitat': (p) => [
    path('M3 20.5a9 9 0 0 1 18 0z'),
    path('M4.21 16L19.79 16'),
    path('M7 20.5L9.5 16L12 20.5L14.5 16L17 20.5'),
    path('M9.5 16L12 11.5L14.5 16'),
    round(18.5, 5.5, 3, p),
  ],
  'space-greenhouse': () => [
    path('M4 20v-8a8 8 0 0 1 16 0v8'),
    path('M2.5 20L21.5 20'),
    path('M12 20L12 13.5'),
    path('M12 15.5c-2.8 0-4.3-1.5-4.3-4 2.8 0 4.3 1.5 4.3 4z'),
    path('M12 13.5c0-2.5 1.5-4 4.3-4 0 2.5-1.5 4-4.3 4z'),
  ],
  'rocket-fuel-tank': (p) => [
    rect(6, 2.5, 12, 19, R(6, p, 6)),
    path('M6 8L18 8'),
    path('M6.18 17L17.82 17'),
    path('M12 10C13.5 11.8 14.3 13 14.3 13.8A2.3 2.3 0 0 1 9.7 13.8C9.7 13 10.5 11.8 12 10Z'),
  ],
  'escape-tower': (p) => [
    poly(
      [
        [8, 15.5],
        [16, 15.5],
        [20, 21.5],
        [4, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9.5 15.5L11.11 9.29'),
    path('M14.5 15.5L12.89 9.29'),
    path('M10.2 12.8L13.8 12.8'),
    rect(10, 2.5, 4, 7, R(2, p, 2)),
    path('M10 7.5L7.5 11'),
    path('M14 7.5L16.5 11'),
  ],
  'grid-fin': (p) => [
    rect(8.5, 3.5, 13, 17, R(1.5, p, 6.5)),
    path('M8.5 12L15 3.5L21.5 12L15 20.5Z'),
    path('M8.94 3.94L21.06 20.06'),
    path('M21.06 3.94L8.94 20.06'),
    path('M3 3L3 21'),
    path('M3 12L8.5 12'),
  ],
  'landing-legs': (p) => [
    path('M9 16L9 5C9 3.5 10.5 2.5 12 2.5S15 3.5 15 5L15 16Z'),
    path('M9 11L4 20.5'),
    path('M15 11L20 20.5'),
    path('M2.5 20.5L6.5 20.5'),
    path('M17.5 20.5L21.5 20.5'),
    poly(
      [
        [10.5, 16],
        [13.5, 16],
        [14.5, 19],
        [9.5, 19],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'drone-ship': (p) => [
    rect(10, 2.5, 4, 9, R(2, p, 2)),
    path('M10 8L7 13.5'),
    path('M14 8L17 13.5'),
    poly(
      [
        [2.5, 13.5],
        [21.5, 13.5],
        [19, 17.5],
        [5, 17.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3 20.5C4.5 19.5 6 19.5 7.5 20.5S10.5 21.5 12 20.5S15 19.5 16.5 20.5S19.5 21.5 21 20.5'),
  ],
  'flying-saucer': () => [
    path('M7.5 9C7.5 5.5 9.5 3.5 12 3.5S16.5 5.5 16.5 9'),
    path('M2.5 12C2.5 10 6.8 8.5 12 8.5S21.5 10 21.5 12S17.2 15.5 12 15.5S2.5 14 2.5 12Z'),
    path('M8 17.5L6.5 20'),
    path('M16 17.5L17.5 20'),
    path('M12 18L12 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'moon-flag': P(4, ['swing'], swing(2, [20, 3.5], 5)),
  'moon-base': P(5, ['lift'], lift(4, [17.5, 7], 1)),
  'mars-habitat': P(5, ['pop'], pop([0, 1, 2, 3], [12, 20.5], 0.08)),
  'space-greenhouse': P(5, ['swing'], swing([2, 3, 4], [12, 20], 5)),
  'rocket-fuel-tank': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'escape-tower': P(7, ['lift'], lift(ALL, [12, 12], 1.2)),
  'grid-fin': P(6, ['swing'], swing([0, 1, 2, 3], [8.5, 12], 8)),
  'landing-legs': P(6, ['press'], press(ALL, [12, 20.5], 1)),
  'drone-ship': P(5, ['rattle'], rattle(ALL, [12, 11.88], 0.8)),
  'flying-saucer': P(5, ['lift'], lift(ALL, [12, 12], 1.2)),
}
