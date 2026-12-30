// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'drag-racer': 'sport',
  'rally-car': 'sport',
  'motocross-bike': 'sport',
  'sidecar-motorcycle': 'sport',
  'racing-helmet': 'sport',
  'checkered-flag': 'sport',
  'pit-board': 'sport',
  'racing-suit': 'sport',
  'tire-stack': 'sport',
  'wheel-gun': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'drag-racer': (p) => [
    round(17, 14.5, 4.5, p),
    round(4.5, 17, 2, p),
    path('M4.5 17L2.5 15L11 11.5L14 8.5L17 8.5L17 10'),
    path('M6.5 17L13.25 17'),
    path('M20.5 11.57L20.5 5.5'),
    path('M17.5 5.5L20.5 5.5'),
  ],
  'rally-car': (p) => [
    path('M5.5 12L7.5 7.5L16.5 7.5L18.5 12'),
    rect(3, 12, 18, 6, R(2, p, 3)),
    rect(7, 3, 10, 4.5, R(2, p, 2.25)),
    path('M12 3L12 7.5'),
    path('M6 18L6 21'),
    path('M18 18L18 21'),
    dot(7, 15),
    dot(17, 15),
  ],
  'motocross-bike': (p) => [
    round(6, 16.5, 3.5, p),
    round(18, 16.5, 3.5, p),
    path('M6 16.5L9 11L12 16.5L14 16.5L16 9L18 16.5'),
    path('M3 9.5L12 11L16 9'),
    path('M13.96 5.26L16 9'),
    path('M12.5 5.5L15.5 5'),
  ],
  'sidecar-motorcycle': (p) => [
    round(5.5, 16, 3, p),
    path('M5.5 16L7.5 9L12 9'),
    path('M14.5 11L12 4.5L9 4.5'),
    path('M9.5 11L18 11C20 11 21.5 12.5 21.5 14S20 16.5 18.5 16.5L13 16.5C10.5 16.5 9.5 14 9.5 11Z'),
    round(16.5, 17.5, 2.5, p),
  ],
  'racing-helmet': () => [
    path('M3.5 19L3.5 13C3.5 7.5 7.5 4 12.5 4S20.5 7.5 20.5 12.5L20.5 16.5C20.5 18 19.5 19 18 19Z'),
    path('M20.24 10L12 10C10.5 10 9.5 11 9.5 12.5S10.5 15 12 15L20.5 15'),
  ],
  'checkered-flag': () => [
    path('M4 21.5L4 4'),
    path('M4 4C7 2.5 9 2.5 12 4S17 5.5 20 4L20 14C17 15.5 15 15.5 12 14S7 12.5 4 14Z'),
    path('M4 9C7 7.5 9 7.5 12 9S17 10.5 20 9'),
    path('M9.3 3.02L9.3 13.02'),
    path('M14.7 4.98L14.7 14.98'),
  ],
  'pit-board': (p) => [
    rect(4, 2.5, 16, 14, R(2, p, 7)),
    path('M7.5 13L16.5 13'),
    path('M7.5 7L9 7L9 9.8'),
    path('M12.5 6.5L16.5 6.5L14 10.5'),
    path('M12 16.5L12 21.5'),
  ],
  'racing-suit': () => [
    path(
      'M9 2.5L15 2.5L19.5 5.5L21 14.5L18 15L16 9L16 12L17.5 21.5L13.5 21.5L12 14L10.5 21.5L6.5 21.5L8 12L8 9L6 15L3 14.5L4.5 5.5Z',
    ),
    path('M12 2.5L12 11.5'),
    path('M8 11.5L16 11.5'),
  ],
  'tire-stack': () => [
    path('M4 6C4 4.3 7.6 3 12 3S20 4.3 20 6S16.4 9 12 9S4 7.7 4 6Z'),
    path('M4 6L4 18C4 19.7 7.6 21 12 21S20 19.7 20 18L20 6'),
    path('M4 10C4 11.7 7.6 13 12 13S20 11.7 20 10'),
    path('M4 14C4 15.7 7.6 17 12 17S20 15.7 20 14'),
    path('M9.5 6L14.5 6'),
  ],
  'wheel-gun': (p) => [
    rect(7, 4, 11, 7, R(2, p, 3.5)),
    rect(3, 5.5, 4, 4, R(1, p, 2)),
    path('M13 11L14.5 18L18.5 18L16.89 10.79'),
    path('M16.5 18C16.5 20 18.5 20.5 21.5 20'),
    path('M18 7.5L21 7.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'drag-racer': P(6, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
  'rally-car': P(8, ['rattle'], rattle(ALL, [12, 12], 1)),
  'motocross-bike': P(6, ['lift'], lift(ALL, [12, 20], 1)),
  'sidecar-motorcycle': P(5, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
  'racing-helmet': P(2, ['swing'], swing(ALL, [12, 19], 8)),
  'checkered-flag': P(5, ['flicker'], flicker([1, 2, 3, 4], [4, 9])),
  'pit-board': P(5, ['swing'], swing(ALL, [12, 21.5], 8)),
  'racing-suit': P(3, ['press'], press(ALL, [12, 21.5], 1)),
  'tire-stack': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'wheel-gun': P(5, ['rattle'], rattle(ALL, [12.25, 12.09], 1)),
}
