// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'track-bike': 'sport',
  'skate-tool': 'sport',
  'horse-blanket': 'sport',
  'rope-ascender': 'sport',
  'glider-winch': 'sport',
  'game-call': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'track-bike': (p) => [
    round(6.5, 15, 4, p),
    round(17.5, 15, 4, p),
    round(6.5, 15, 1, p),
    path('M6.5 15L9 8.5L15.4 8.5L11.5 15Z'),
    path('M17.5 15L14.5 5.5'),
    path('M12.5 5.5L16 5.5C18 5.5 17.5 8.5 15.4 8.5'),
    path('M7 6.5L11 6.5'),
  ],
  'skate-tool': (p) => [
    poly(
      [
        [3, 4],
        [21, 4],
        [21, 10.5],
        [15.5, 10.5],
        [15.5, 21],
        [8.5, 21],
        [8.5, 10.5],
        [3, 10.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(6.5, 7, 1.5, p),
    round(17.5, 7, 1.5, p),
    round(12, 16.5, 1.5, p),
  ],
  'horse-blanket': (p) => [
    poly(
      [
        [8, 9],
        [19, 9],
        [20, 16],
        [7, 16],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M7.72 10.96L6 8.5L3.5 10L2.5 8L6 3.5L9.5 9'),
    path('M9 16L9 21'),
    path('M18 16L18 21'),
    path('M13.5 9L13.5 16'),
    path('M18.78 9.69C21 10 21.5 12.5 21.5 15.5'),
  ],
  'rope-ascender': (p) => [
    path('M9.5 5L16 5L16 15C16 18 14.5 19 11.5 19L10.5 19C8.5 19 7 17.5 7 15.5L7 11.5C7 8.5 9.5 7.5 9.5 5Z'),
    rect(9.5, 10.5, 4, 5.5, R(2, p, 2)),
    path('M13 2.5L13 5'),
    path('M13 18.9L13 21.5'),
  ],
  'glider-winch': (p) => [
    round(7, 17, 3.5, p),
    round(7, 17, 0.5, p),
    path('M2.5 20.5L11.5 20.5'),
    path('M9.5 14.5L15.5 12'),
    rect(10, 6.5, 11.5, 2, R(1, p, 1)),
    path('M15.5 3L15.5 12'),
    path('M13 3L18 3'),
  ],
  'game-call': (p) => [
    rect(2.5, 6.5, 4, 5, R(1, p, 2)),
    path('M6.39 7L9 7L11 5L17 5L17 13L11 13L9 11L6.39 11'),
    path('M11 5L11 13'),
    path('M14 13C14 17 12 19 9.5 19S6 16.5 8.5 15.5S14 16.5 15 19'),
    path('M20 6C21.5 8 21.5 10 20 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'track-bike': P(7, ['bounce'], lift(ALL, [12, 19], 1)),
  'skate-tool': P(4, ['swing'], swing(ALL, [12, 12.5], 12)),
  'horse-blanket': P(6, ['bounce'], lift(ALL, [12, 21], 1)),
  'rope-ascender': P(4, ['lift'], lift([0, 1], [11.5, 12], 1.5)),
  'glider-winch': P(7, ['lift'], lift([4, 5, 6], [15.75, 7.5], 1.2)),
  'game-call': P(5, ['rattle'], rattle(ALL, [11.81, 12], 0.9)),
}
