// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bellhop-cart': 'transport',
  'shuttle-bus': 'transport',
  limousine: 'transport',
  'valet-key': 'transport',
  'luggage-scale': 'transport',
  'steamer-trunk': 'transport',
  'hat-box': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'bellhop-cart': (p) => [
    path('M5 17V9c0-3.5 3-6 7-6s7 2.5 7 6v8'),
    path('M3 17L21 17'),
    rect(8, 10.5, 8, 6.5, R(1.5, p, 3.25)),
    path('M10 10.5V7.5h4v3'),
    round(7, 19.5, 2, p),
    round(17, 19.5, 2, p),
  ],
  'shuttle-bus': (p) => [
    path(
      'M5 17.5L4 17.5C3.4 17.5 3 17.1 3 16.5L3 6.5C3 5.9 3.4 5.5 4 5.5L16 5.5C19 5.5 21 8.5 21 12L21 16.5C21 17.1 20.6 17.5 20 17.5L19 17.5',
    ),
    path('M9 17.5L15 17.5'),
    path('M3 11.5L20.99 11.5'),
    path('M8.5 5.5L8.5 11.5'),
    path('M14.5 5.5L14.5 11.5'),
    round(7, 17.5, 2, p),
    round(17, 17.5, 2, p),
  ],
  limousine: (p) => [
    path('M3.5 15L2.5 15L2.5 11L5 10.5L7.5 7.5L18 7.5L19.8 10.5L21.5 11L21.5 15L20.5 15'),
    path('M7.5 15L16.5 15'),
    path('M5 10.5L19.8 10.5'),
    path('M10.5 7.5L10.5 10.5'),
    path('M15 7.5L15 10.5'),
    round(5.5, 15, 2, p),
    round(18.5, 15, 2, p),
  ],
  'valet-key': (p) => [
    round(12, 8.5, 6, p),
    path('M10.5 11.5L10.5 5.5L12.5 5.5C14.8 5.5 14.8 9 12.5 9L10.5 9'),
    path('M12 14.5L12 20.5'),
    path('M12 17.5L15 17.5'),
    path('M12 20.5L14.5 20.5'),
  ],
  'luggage-scale': (p) => [
    path('M10 6L10 3.5L14 3.5L14 6'),
    rect(6.5, 6, 11, 10.5, R(2, p, 5.25)),
    rect(3, 16.5, 18, 4.5, R(1.5, p, 2.25)),
    path('M10 18.8L14 18.8'),
  ],
  'steamer-trunk': (p) => [
    rect(3, 5.5, 18, 13.5, R(2, p, 6.75)),
    path('M3 10.5L21 10.5'),
    path('M7 5.5L7 19'),
    path('M17 5.5L17 19'),
    path('M10.5 10.5L10.5 13L13.5 13L13.5 10.5'),
  ],
  'hat-box': () => [
    path('M4 10C4 8.3 7.6 7 12 7S20 8.3 20 10S16.4 13 12 13S4 11.7 4 10Z'),
    path('M4 10L4 18C4 19.7 7.6 21 12 21S20 19.7 20 18L20 10'),
    path('M7 7.7C7 1.5 17 1.5 17 7.7'),
    path('M9 12.79L9 20.8'),
    path('M15 12.79L15 20.8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bellhop-cart': P(6, ['roll'], rattle(ALL, [12, 21.5], 0.8)),
  'shuttle-bus': P(7, ['drive'], rattle(ALL, [12, 19.5], 0.8)),
  limousine: P(7, ['drive'], rattle(ALL, [12, 17], 0.8)),
  'valet-key': P(5, ['jingle'], swing(ALL, [12, 2.5], 8)),
  'luggage-scale': P(4, ['weigh'], press([0, 1], [12, 16.5], 1)),
  'steamer-trunk': P(5, ['bounce'], lift(ALL, [12, 19], 1)),
  'hat-box': P(5, ['bounce'], lift(ALL, [12, 21], 1)),
}
