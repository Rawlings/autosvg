// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  unicycle: 'sport',
  'cycling-glove': 'sport',
  'inline-skate': 'sport',
  'skate-ramp': 'sport',
  'half-pipe': 'sport',
  'grind-rail': 'sport',
  'kick-scooter': 'sport',
  longboard: 'sport',
  'go-kart': 'sport',
}

export const recipes: Record<string, Recipe> = {
  unicycle: (p) => [
    round(12, 15, 6.5, p),
    round(12, 15, 1, p),
    path('M12 14L12 4.02'),
    path('M8.5 3.5L15.5 4.5'),
    path('M9.5 15L14.5 15'),
  ],
  'cycling-glove': (p) => [
    path(
      'M8 21L8 17C6.5 15.5 5 13 4.5 11C4.2 9.5 6 9 7 10.3L8.5 12L8.5 5C8.5 3.3 11.2 3.3 11.2 5L11.2 4C11.2 2.3 14 2.3 14 4L14 5C14 3.3 16.8 3.3 16.8 5L16.8 7C16.8 5.3 19.5 5.3 19.5 7L19.5 15C19.5 17 18.5 18 18 19L18 21Z',
    ),
    path('M8 17.5L18.66 17.5'),
    round(13.5, 13, 2, p),
  ],
  'inline-skate': (p) => [
    path('M5 3L11 3L11 9C12 11 14 11.5 17 12C19.5 12.5 20.5 13.5 20.5 16L5 16Z'),
    path('M5 7L8 7'),
    round(6.5, 19, 2, p),
    round(12.5, 19, 2, p),
    round(18.5, 19, 2, p),
  ],
  'skate-ramp': (p) => [
    path('M2.5 20.5C11 20.5 16.5 15 16.5 5L21.5 5L21.5 20.5Z'),
    path('M3 7.5C3.5 9 4.5 9.5 6 9L11.5 5C12.5 4.3 12.8 3.5 12.5 2.5'),
    round(6, 12, 1, p),
    round(10.5, 9, 1, p),
  ],
  'half-pipe': () => [
    path('M2.5 6L6 6C6 14 8 17.5 12 17.5S18 14 18 6L21.5 6L21.5 20.5L2.5 20.5Z'),
    path('M6 3L6 6'),
    path('M18 3L18 6'),
  ],
  'grind-rail': (p) => [
    path('M2.5 11.5L21.5 15'),
    path('M6 12.2L6 18.5'),
    path('M18 14.4L18 18.5'),
    path('M3.5 6C4 7.5 5 8 6.5 8.3L17 10.3C18.5 10.6 19.5 10 20 9'),
    round(8.5, 10.5, 1.5, p),
    round(15.5, 12, 1.5, p),
  ],
  'kick-scooter': (p) => [
    round(5.5, 18.5, 2.5, p),
    round(18.5, 18.5, 2.5, p),
    path('M8 18.5L16 18.5'),
    pline(
      [
        [18.5, 16],
        [15.5, 3.5],
        [11.5, 3.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  longboard: (p) => [
    poly(
      [
        [16.95, 2.1],
        [21.9, 7.05],
        [7.05, 21.9],
        [2.1, 16.95],
      ],
      [3.5, 3.5, 3.5, 3.5],
      p,
    ),
    path('M12.35 3.87L20.13 11.65'),
    path('M3.87 12.35L11.65 20.13'),
  ],
  'go-kart': (p) => [
    rect(3, 3.5, 3.5, 6, R(1.5, p, 1.75)),
    rect(17.5, 3.5, 3.5, 6, R(1.5, p, 1.75)),
    rect(2.5, 14.5, 3.5, 6.5, R(1.5, p, 1.75)),
    rect(18, 14.5, 3.5, 6.5, R(1.5, p, 1.75)),
    path('M10 2.5L14 2.5L16 8.5L16 19L8 19L8 8.5ZM6.5 6.5L8.7 6.5M17.5 6.5L15.3 6.5M6 17.5L8 17.5M18 17.5L16 17.5'),
    round(12, 12.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  unicycle: P(5, ['swing'], swing(ALL, [12, 21.5], 6)),
  'cycling-glove': P(3, ['swing'], swing(ALL, [11.98, 21], 8)),
  'inline-skate': P(5, ['rattle'], rattle(ALL, [12.5, 12], 0.8)),
  'skate-ramp': P(4, ['lift'], lift([1, 2, 3], [7.81, 7.75], 1)),
  'half-pipe': P(3, ['lift'], lift(ALL, [12, 20.5], 1)),
  'grind-rail': P(6, ['rattle'], rattle([3, 4, 5], [11.75, 9.75], 1)),
  'kick-scooter': P(4, ['lift'], lift(ALL, [12, 21], 1)),
  longboard: P(3, ['swing'], swing(ALL, [12, 12], 8)),
  'go-kart': P(6, ['rattle'], rattle(ALL, [12, 11.75], 0.8)),
}
