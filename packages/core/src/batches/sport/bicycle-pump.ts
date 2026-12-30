// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, ramp, rattle, withStates } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bicycle-pump': 'sport',
  'bicycle-lock': 'sport',
  'bicycle-light': 'sport',
  'water-bottle-cage': 'sport',
  'bicycle-rack': 'sport',
  'mountain-bike': 'sport',
  'road-bike': 'sport',
  'bmx-bike': 'sport',
  'tandem-bicycle': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'bicycle-pump': (p) => [
    path('M7.5 4L13.5 4'),
    path('M10.5 4L10.5 10'),
    rect(8, 10, 5, 10.5, R(1, p, 2.5)),
    path('M4.5 20.5L16.5 20.5'),
    path('M13 18.5C16 18.5 18 17.5 18 14.5L18 11C18 9.5 19 9 20 9'),
  ],
  'bicycle-lock': (p) => [
    path('M7 14.5L7 8.5C7 2.5 17 2.5 17 8.5L17 14.5'),
    rect(3.5, 14.5, 17, 6, R(2, p, 3)),
    dot(12, 17.5),
  ],
  'bicycle-light': (p) => [
    rect(3, 6, 11, 9, R(4, p, 4.5)),
    path('M8 15L8 19'),
    path('M5 19L11 19'),
    path('M17 7L20.5 5'),
    path('M17.5 10.5L21.5 10.5'),
    path('M17 14L20.5 16'),
  ],
  'water-bottle-cage': () => [
    path(
      'M10 2.5L14 2.5L14 5C15.5 5.5 16.5 6.5 16.5 8L16.5 20C16.5 21 16 21.5 15 21.5L9 21.5C8 21.5 7.5 21 7.5 20L7.5 8C7.5 6.5 8.5 5.5 10 5Z',
    ),
    path('M4.5 9.5L4.5 16.5C4.5 19.5 6 20.5 7.5 20.5L16.5 20.5C18 20.5 19.5 19.5 19.5 16.5L19.5 9.5'),
    path('M7.5 14L16.5 14'),
  ],
  'bicycle-rack': () => [
    path('M4 20L4 8.5C4 3 10.5 3 10.5 8.5L10.5 14.5C10.5 17.5 13.5 17.5 13.5 14.5L13.5 8.5C13.5 3 20 3 20 8.5L20 20'),
    path('M2.5 20L21.5 20'),
  ],
  'mountain-bike': (p) => [
    round(5.5, 17.5, 3, p),
    round(18.5, 17.5, 3, p),
    path('M5.5 17.5L9 12L15 12L18.5 17.5'),
    path('M9 12L12 17.5L15 12L15 9.5L17 9.5'),
    path('M7.5 10.5L10.5 10.5'),
    path('M9 10.5L9 12'),
    path('M3 8L8 2.5L11 6L13 4L17 8'),
  ],
  'road-bike': (p) => [
    round(6, 15.5, 3.5, p),
    round(18, 15.5, 3.5, p),
    path('M6 15.5L10 8.5L15.5 8.5L18 15.5'),
    path('M6 15.5L11.5 15.5L15.5 8.5L15.5 6L17.5 6C19.5 6 19.5 9 17.5 9'),
    path('M10 8.5L10 6.5'),
    path('M8.5 6.5L11.5 6.5'),
  ],
  'bmx-bike': (p) => [
    round(5.5, 17, 3, p),
    round(18.5, 17, 3, p),
    path('M5.5 17L10 12L15 12L18.5 17'),
    path('M5.5 17L11 17L15 12L13.5 4.5L17 4.5'),
    path('M10 12L9 10'),
    path('M7.5 10L10.5 10'),
  ],
  'tandem-bicycle': (p) => [
    round(5.5, 15.5, 3, p),
    round(18.5, 15.5, 3, p),
    path('M5.5 15.5L8 8.5L16.5 8.5L18.5 15.5'),
    path('M5.5 15.5L11 15.5L16.5 8.5L16.5 5.5L18.5 5.5'),
    path('M8 8.5L11 15.5L13.5 8.5'),
    path('M8 8.5L8 5.5M6.5 5.5L9.5 5.5'),
    path('M13.5 8.5L13.5 5.5M12 5.5L15 5.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bicycle-pump': P(5, ['press'], press([0, 1], [10.5, 4], 1.2)),
  'bicycle-lock': withStates(P(3, ['lift', 'open'], lift(0, [12, 9.25], 1), on(0, ramp(2, { x: 0, y: -1.5 }))), [
    'open',
  ]),
  'bicycle-light': P(6, ['pop'], pop([3, 4, 5], [14, 10.5], 0.15)),
  'water-bottle-cage': P(3, ['lift'], lift(0, [12, 12], 1.2)),
  'bicycle-rack': P(2, ['press'], press(0, [12, 20], 0.8)),
  'mountain-bike': P(7, ['rattle'], rattle(ALL, [12, 11.5], 0.6)),
  'road-bike': P(6, ['lift'], lift(ALL, [12, 19], 0.8)),
  'bmx-bike': P(6, ['lift'], lift(ALL, [12, 20], 1)),
  'tandem-bicycle': P(7, ['lift'], lift(ALL, [12, 18.5], 0.8)),
}
