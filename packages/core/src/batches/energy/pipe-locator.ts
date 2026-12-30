// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pipe-locator': 'energy',
  'hydrant-wrench': 'energy',
  'district-heating-pipe': 'energy',
  'gas-regulator': 'energy',
  'gas-holder': 'energy',
  'meter-reader-handheld': 'energy',
  'high-voltage-sign': 'energy',
  'lightning-rod': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'pipe-locator': (p) => [
    path('M6 20L10.88 7.24'),
    round(12, 5, 2.5, p),
    rect(3, 18, 6, 3.5, R(1.5, p, 1.75)),
    path('M13 15C15 13.5 18 13.5 20 15'),
    path('M11.5 18.5C14.5 16 18.5 16 21.5 18.5'),
  ],
  'hydrant-wrench': (p) => [
    path('M9.5 3A4.5 4.5 0 1 0 14.5 3L14.5 6.5L12 8.5L9.5 6.5Z'),
    rect(10, 11.5, 4, 9.5, R(2, p, 2)),
  ],
  'district-heating-pipe': (p) => [
    round(12, 15, 6.5, p),
    round(12, 15, 2.5, p),
    path('M8 6C7 4.5 9 4 8 2.5'),
    path('M12 6C11 4.5 13 4 12 2.5'),
    path('M16 6C15 4.5 17 4 16 2.5'),
  ],
  'gas-regulator': (p) => [
    path('M4.5 10C4.5 6 8 4 12 4S19.5 6 19.5 10Z'),
    rect(8, 10, 8, 8, R(2, p, 4)),
    path('M2.5 14L8 14'),
    path('M16 14L21.5 14'),
    path('M12 18L12 21'),
    dot(12, 7),
  ],
  'gas-holder': (p) => [
    rect(6, 10, 12, 11, R(1, p, 5.5)),
    path('M6.29 10.29C6 8 9 7 12 7S18 8 17.71 10.29'),
    path('M3 3.5L3 21'),
    path('M21 3.5L21 21'),
    path('M3 3.5L21 3.5'),
    path('M6 14L18 14'),
  ],
  'meter-reader-handheld': (p) => [
    rect(6, 8, 12, 13.5, R(2.5, p, 6)),
    rect(8.5, 10.5, 7, 4.5, R(0.5, p, 2.25)),
    dot(9.5, 18),
    dot(12, 18),
    dot(14.5, 18),
    path('M8.5 5C10.5 2.5 13.5 2.5 15.5 5'),
  ],
  'high-voltage-sign': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 19.5],
        [2.5, 19.5],
      ],
      [2, 2, 2],
      p,
    ),
    path('M12.5 7.5L9.5 13L12 13L11 17L14.5 11.5L12 11.5Z'),
  ],
  'lightning-rod': () => [
    path('M13 8.5L13 16.5'),
    path('M13 8.5L13 3.5'),
    path('M5 21.5L5 17.5L13 13.5L21 17.5L21 21.5'),
    path('M7 3L3.5 8.5L6 8.5L5 12.5L9 7L6.5 7Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pipe-locator': P(5, ['scan'], swing([0, 1, 2], [12, 5], 8)),
  'hydrant-wrench': P(2, ['turn'], swing(ALL, [12, 7.5], 20)),
  'district-heating-pipe': P(5, ['heat'], ...stagger([2, 3, 4], { x: 0, y: -1 })),
  'gas-regulator': P(6, ['adjust'], press([0, 5], [12, 10], 1)),
  'gas-holder': P(6, ['rise'], lift(1, [12, 10.29], 1)),
  'meter-reader-handheld': P(6, ['read'], press([2, 3, 4], [12, 18], 1), lift(5, [12, 5], 0.8)),
  'high-voltage-sign': P(2, ['flash'], pop(1, [12, 12.5], 0.15)),
  'lightning-rod': P(4, ['strike'], lift(3, [6.25, 7.75], 1.2)),
}
