// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tap-turner': 'health',
  'magnifying-lamp': 'health',
  'amplified-headset': 'health',
  'adult-diaper': 'health',
  'pressure-cushion': 'health',
  'non-slip-mat': 'health',
  'seven-day-medicine-box': 'health',
  'wandering-tracker': 'health',
}

export const recipes: Record<string, Recipe> = {
  'tap-turner': (p) => [
    path('M10.5 21L10.5 13'),
    path('M10.5 15L7 15A3.5 3.5 0 0 0 3.5 18.5L3.5 19.5'),
    path('M7.5 21L13.5 21'),
    rect(7.5, 8, 6, 5, R(1.5, p, 2.5)),
    rect(13.5, 9, 7.5, 3, R(1.5, p, 1.5)),
    path('M5.5 6C8 2.5 13 2.5 15.5 6'),
    path('M15.5 3L15.5 6L12.5 6'),
  ],
  'magnifying-lamp': (p) => [
    round(15.5, 8.5, 5.5, p),
    round(15.5, 8.5, 2.5, p),
    pline(
      [
        [10, 8.5],
        [4, 13.5],
        [7.5, 20.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M3.5 20.5L13.5 20.5'),
  ],
  'amplified-headset': (p) => [
    path('M5 15v-4a7 7 0 0 1 14 0v4'),
    rect(3, 13, 4.5, 7, R(2, p, 2.25)),
    rect(16.5, 13, 4.5, 7, R(2, p, 2.25)),
    path('M12 14L12 19'),
    path('M10 16.5L14 16.5'),
  ],
  'adult-diaper': () => [
    path('M3.5 5.5h17V10c-3.5.5-5.5 3.5-5.5 9H9c0-5.5-2-8.5-5.5-9z'),
    path('M3.5 9L7.5 9'),
    path('M16.5 9L20.5 9'),
  ],
  'pressure-cushion': () => [
    path('M3 10.5c0-3 4-5 9-5s9 2 9 5v3.5c0 3-4 5-9 5s-9-2-9-5z'),
    path('M8.5 10.5c0-1 1.6-1.8 3.5-1.8s3.5.8 3.5 1.8s-1.6 1.8-3.5 1.8s-3.5-.8-3.5-1.8z'),
    path('M3 10.5c0 3 4 5 9 5s9-2 9-5'),
  ],
  'non-slip-mat': (p) => [
    poly(
      [
        [6.5, 4.5],
        [21.5, 4.5],
        [17.5, 19.5],
        [2.5, 19.5],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M8.6 8.5c1.3-1.2 2.6-1.2 3.9 0s2.6 1.2 3.9 0'),
    path('M7.6 12c1.3-1.2 2.6-1.2 3.9 0s2.6 1.2 3.9 0'),
    path('M6.6 15.5c1.3-1.2 2.6-1.2 3.9 0s2.6 1.2 3.9 0'),
  ],
  'seven-day-medicine-box': (p) => [
    rect(2.5, 5, 19, 14, R(2.5, p, 7)),
    path('M2.5 12h19M7.25 5v7M12 5v7M16.75 5v7M8.8 12v7M15.2 12v7'),
    dot(5, 8.5),
    dot(9.5, 8.5),
    dot(14.5, 8.5),
    dot(19, 8.5),
    dot(5.5, 15.5),
    dot(18.5, 15.5),
  ],
  'wandering-tracker': (p) => [
    rect(6, 6, 12, 12, R(3.5, p, 6)),
    path('M8.54 6.13L9 3L15 3L15.46 6.13'),
    path('M8.54 17.87L9 21L15 21L15.46 17.87'),
    path('M12 15.5s-2.8-2.5-2.8-4.5a2.8 2.8 0 0 1 5.6 0c0 2-2.8 4.5-2.8 4.5z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tap-turner': P(7, ['turn'], swing([3, 4], [10.5, 13], 8)),
  'magnifying-lamp': P(4, ['nod'], swing([0, 1], [4, 13.5], 8)),
  'amplified-headset': P(5, ['boost'], pop([3, 4], [12, 16.5], 0.2)),
  'adult-diaper': P(3, ['wiggle'], swing(ALL, [12, 5.5], 6)),
  'pressure-cushion': P(3, ['press'], press(ALL, [12, 19], 1)),
  'non-slip-mat': P(4, ['grip'], press(ALL, [12, 19.5], 1)),
  'seven-day-medicine-box': P(8, ['rattle'], rattle(ALL, [12, 12], 0.9)),
  'wandering-tracker': P(4, ['ping'], lift(3, [12, 15.5], 1.2)),
}
