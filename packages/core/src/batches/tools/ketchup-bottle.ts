// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ketchup-bottle': 'tools',
  'mustard-bottle': 'tools',
  'napkin-dispenser': 'tools',
  'condiment-caddy': 'tools',
  'paper-tray': 'tools',
  'order-spike': 'tools',
  'checker-basket': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'ketchup-bottle': (p) => [
    path(
      'M10 5.5L10 7.5C10 9 7 10 7 12.5L7 19.5A1.5 1.5 0 0 0 8.5 21L15.5 21A1.5 1.5 0 0 0 17 19.5L17 12.5C17 10 14 9 14 7.5L14 5.5Z',
    ),
    rect(9.5, 2.5, 5, 3, R(1, p, 1.5)),
    round(12, 16.5, 2.5, p),
    path('M10 12.8L12 14L14 12.8'),
  ],
  'mustard-bottle': () => [
    path(
      'M7 10C8.5 13 8.5 14 7 17L7 19.5A1.5 1.5 0 0 0 8.5 21L15.5 21A1.5 1.5 0 0 0 17 19.5L17 17C15.5 14 15.5 13 17 10Z',
    ),
    path('M7 10L11 5.5L11.5 2.5L12.5 2.5L13 5.5L17 10'),
    path('M9.5 16C10.3 14.5 11.2 14.5 12 16S13.7 17.5 14.5 16'),
  ],
  'napkin-dispenser': (p) => [
    rect(3.5, 9, 17, 12, R(2.5, p, 6)),
    path('M8 9C8 7 8.5 3 9.5 2.5C11 2.5 11.5 4 13 4S15 3 16.5 2.5C16.5 4 16 7 16 9'),
    path('M8 13.5L16 13.5'),
  ],
  'condiment-caddy': (p) => [
    path('M3 12.5L21 12.5L21 18A2 2 0 0 1 19 20L5 20A2 2 0 0 1 3 18Z'),
    path('M5.5 12.5L5.5 8.5L7 6.5L7 4L9.5 4L9.5 6.5L11 8.5L11 12.5'),
    path('M13.5 12.5L13.5 7.5L18.5 7.5L18.5 12.5'),
    pline(
      [
        [14.5, 7.5],
        [16, 4.5],
        [17.5, 7.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9 16.2L15 16.2'),
  ],
  'paper-tray': () => [
    path('M2.5 9L6 16.5C6.5 17.5 7 18 8 18L16 18C17 18 17.5 17.5 18 16.5L21.5 9C17 12.5 7 12.5 2.5 9Z'),
    path('M2.5 9C7 5.5 17 5.5 21.5 9'),
    path('M8.5 14L9.5 18'),
    path('M15.5 14L14.5 18'),
  ],
  'order-spike': (p) => [
    path('M5 21.5C5 19.5 8 18.5 12 18.5S19 19.5 19 21.5Z'),
    path('M12 2.5L12 18.5'),
    poly(
      [
        [4.5, 10],
        [16, 8],
        [17.5, 14],
        [6, 16],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7.5 12.5L12 11.5'),
  ],
  'checker-basket': () => [
    path('M2.5 9.5L21.5 9.5L19 19A2 2 0 0 1 17 20.5L7 20.5A2 2 0 0 1 5 19Z'),
    path('M4.5 9.5L3 5C6 6 7.5 5.5 9 3.5C10.5 5.5 13.5 6 15 4C16.5 6 18.5 6 21 5L19.5 9.5'),
    rect(7.5, 12, 3, 3, 0),
    rect(10.5, 15, 3, 3, 0),
    rect(13.5, 12, 3, 3, 0),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ketchup-bottle': P(4, ['rattle'], rattle(ALL, [12, 21], 1)),
  'mustard-bottle': P(3, ['press'], press(1, [12, 10], 1)),
  'napkin-dispenser': P(3, ['pop'], pop(1, [12.25, 9], 0.12)),
  'condiment-caddy': P(5, ['lift'], lift(ALL, [12, 20], 1)),
  'paper-tray': P(4, ['rattle'], rattle(ALL, [12, 12.19], 1)),
  'order-spike': P(4, ['press'], press([2, 3], [11, 15.93], 1.5)),
  'checker-basket': P(5, ['rattle'], rattle(ALL, [12, 20.5], 1)),
}
