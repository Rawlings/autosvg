// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rupture-disc': 'energy',
  'spectacle-blind': 'energy',
  'utility-pole': 'energy',
  'insulator-disc': 'energy',
  'bushing-terminal': 'energy',
  'substation-breaker': 'energy',
  'distribution-transformer': 'energy',
  'pad-mount-cabinet': 'energy',
  'street-cabinet': 'energy',
  'overhead-switch': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'rupture-disc': (p) => [
    path('M3 7.5L3 18.5'),
    path('M21 7.5L21 18.5'),
    rect(3, 11.5, 18, 3, R(0.5, p, 1.5)),
    path('M7 11.5C7.5 7.5 9.5 5.5 12 5.5S16.5 7.5 17 11.5'),
    path('M12 5.5L11 8L13 9.5'),
  ],
  'spectacle-blind': (p) => [
    round(7, 12, 4.5, p),
    round(17, 12, 4.5, p),
    round(7, 12, 2, p),
    path('M11.5 12L12.5 12'),
    path('M15 14L19 10'),
  ],
  'utility-pole': () => [
    path('M12 3L12 21'),
    path('M4 6L20 6'),
    path('M6 10.5L18 10.5'),
    path('M6 3.5L6 6'),
    path('M18 3.5L18 6'),
    path('M9 21L15 21'),
  ],
  'insulator-disc': () => [
    path('M12 2.5L12 4'),
    path('M6.5 8c0-2.2 2.5-4 5.5-4s5.5 1.8 5.5 4z'),
    path('M6.5 14c0-2.2 2.5-4 5.5-4s5.5 1.8 5.5 4z'),
    path('M6.5 20c0-2.2 2.5-4 5.5-4s5.5 1.8 5.5 4z'),
    path('M12 8L12 10'),
    path('M12 14L12 16'),
    path('M12 20L12 21.5'),
  ],
  'bushing-terminal': (p) => [
    path('M12 2.5L12 6'),
    rect(9, 6, 6, 2.5, R(1, p, 1.25)),
    rect(7.5, 8.5, 9, 2.5, R(1, p, 1.25)),
    rect(6, 11, 12, 2.5, R(1, p, 1.25)),
    rect(4, 16, 16, 5, R(1.5, p, 2.5)),
    path('M12 13.5L12 16'),
  ],
  'substation-breaker': (p) => [
    rect(4, 13, 16, 5.5, R(2, p, 2.75)),
    path('M8.5 13L6 3.5'),
    path('M15.5 13L18 3.5'),
    path('M4.5 7L9.5 5.7M5.5 10.5L10.5 9.2'),
    path('M19.5 7L14.5 5.7M18.5 10.5L13.5 9.2'),
    path('M7 18.5L7 21.5'),
    path('M17 18.5L17 21.5'),
  ],
  'distribution-transformer': (p) => [
    rect(8, 8, 12, 12, R(3, p, 6)),
    path('M11 8L11 4'),
    path('M17 8L17 4'),
    path('M8 12L20 12'),
    path('M4.5 3L4.5 21.5'),
    path('M4.5 14L8 14'),
  ],
  'pad-mount-cabinet': (p) => [
    rect(3, 4.5, 18, 12, R(1.5, p, 6)),
    path('M12 4.5L12 16.5'),
    path('M2.5 19.5L21.5 19.5'),
    path('M8 7.5L6.5 10.5L9 10.5L7.5 13.5'),
    path('M15 9.5L15 11.5'),
  ],
  'street-cabinet': (p) => [
    rect(5, 3.5, 14, 15.5, R(2, p, 7)),
    path('M8.5 8L15.5 8'),
    path('M8.5 11L15.5 11'),
    path('M15 14.5L15 16'),
    rect(4, 19, 16, 2.5, R(1, p, 1.25)),
  ],
  'overhead-switch': (p) => [
    path('M3 18L21 18'),
    path('M6 18L6 14'),
    path('M18 18L18 14'),
    round(6, 12, 2, p),
    round(18, 12, 2, p),
    path('M7.79 11.11L17 6'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'rupture-disc': P(5, ['burst'], pop([3, 4], [12, 11.5], 0.14)),
  'spectacle-blind': P(5, ['swing'], swing(ALL, [12, 12], 15)),
  'utility-pole': P(6, ['sway'], swing(ALL, [12, 21], 4)),
  'insulator-disc': P(7, ['sway'], swing(ALL, [12, 2.5], 6)),
  'bushing-terminal': P(6, ['spark'], pop([1, 2, 3], [12, 9.75], 0.1)),
  'substation-breaker': P(7, ['trip'], rattle(ALL, [12, 12.5], 0.8)),
  'distribution-transformer': P(6, ['hum'], rattle([0, 1, 2, 3], [14, 12], 0.8)),
  'pad-mount-cabinet': P(5, ['hum'], rattle([0, 1, 3, 4], [12, 10.5], 0.8)),
  'street-cabinet': P(5, ['hum'], rattle([0, 1, 2, 3, 4], [12, 12.5], 0.8)),
  'overhead-switch': P(6, ['close'], swing(5, [6, 12], 20)),
}
