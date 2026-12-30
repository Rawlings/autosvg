// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rope-barrier': 'tools',
  'red-carpet': 'tools',
  'guest-book': 'tools',
  'welcome-mat': 'tools',
  'service-tray': 'tools',
  'champagne-bucket': 'tools',
  'pool-ladder': 'tools',
  'pool-skimmer': 'tools',
  'towel-stack': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'rope-barrier': (p) => [
    round(5, 6, 2, p),
    round(19, 6, 2, p),
    path('M5 8L5 20M2.5 20L7.5 20'),
    path('M19 8L19 20M16.5 20L21.5 20'),
    path('M5 9.5C7.5 15 16.5 15 19 9.5'),
  ],
  'red-carpet': (p) => [
    poly(
      [
        [9.5, 10.5],
        [14.5, 10.5],
        [19, 21],
        [5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M4 7L4 16'),
    path('M20 7L20 16'),
    poly(
      [
        [12, 2],
        [13, 4.5],
        [15.7, 4.7],
        [13.6, 6.4],
        [14.3, 9],
        [12, 7.5],
        [9.7, 9],
        [10.4, 6.4],
        [8.3, 4.7],
        [11, 4.5],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
    dot(4, 6.5),
    dot(20, 6.5),
  ],
  'guest-book': () => [
    path('M12 6.5C10 5 7 4.5 3 5L3 18C7 17.5 10 18 12 19.5C14 18 17 17.5 21 18L21 5C17 4.5 14 5 12 6.5Z'),
    path('M12 6.5L12 19.5'),
    path('M6 9L9 9.3M6 12.5L9 12.8'),
    path('M14.5 13C15.5 10 17 10 16.5 12S17.5 13.5 18.5 11'),
  ],
  'welcome-mat': (p) => [
    pline(
      [
        [7, 12.5],
        [7, 3],
        [17, 3],
        [17, 12.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    dot(14, 8),
    poly(
      [
        [5, 15.5],
        [19, 15.5],
        [22, 21],
        [2, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9 18.2L15 18.2'),
  ],
  'service-tray': () => [
    path('M3 12L21 12'),
    path('M6 3.5L11 3.5C11 6.5 10 8 8.5 8S6 6.5 6 3.5Z'),
    path('M8.5 8L8.5 12'),
    path('M13.5 12L13.5 9L18 9L18 12'),
    path('M3 18L6 16L13 16C15 16 15 18.5 13 18.5L9.5 18.5M13.5 18.5L18.5 16C20.5 15 21.5 17 20 18L15 21L8 21L6 20'),
  ],
  'champagne-bucket': () => [
    path('M5 11.5L19 11.5L17.5 20C17.4 20.6 17 21 16.5 21L7.5 21C7 21 6.6 20.6 6.5 20Z'),
    path('M3.5 11.5L20.5 11.5'),
    path(
      'M9.35 10.09L10.52 7.88C11.37 6.29 13.02 6.38 13.73 5.06L14.9 2.85L17.55 4.26L16.38 6.47C15.67 7.79 16.67 9.11 15.82 10.7L14.65 12.91',
    ),
  ],
  'pool-ladder': () => [
    path('M10 17L10 5.5C10 2.2 5 2.2 5 5.5'),
    path('M18 17L18 5.5C18 2.2 13 2.2 13 5.5'),
    path('M10 8.5L18 8.5'),
    path('M10 13L18 13'),
    path('M3 20.5C4.5 19 6 19 7.5 20.5S10.5 22 12 20.5S15 19 16.5 20.5S19.5 22 21 20.5'),
  ],
  'pool-skimmer': (p) => [
    poly(
      [
        [3, 12],
        [15, 12],
        [13, 17],
        [5, 17],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M12 12L20 3'),
    path('M3 20.5C4.5 19 6 19 7.5 20.5S10.5 22 12 20.5S15 19 16.5 20.5S19.5 22 21 20.5'),
  ],
  'towel-stack': (p) => [
    rect(3, 12, 18, 7, R(2.5, p, 3.5)),
    rect(5, 5, 14, 7, R(2.5, p, 3.5)),
    path('M14 5L14 19'),
    path('M16.5 5L16.5 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'rope-barrier': P(5, ['swing'], swing(4, [12, 9.5], 4)),
  'red-carpet': P(6, ['twinkle'], pop(3, [12, 5.5], 0.15)),
  'guest-book': P(4, ['write'], rattle(3, [15, 14], 1)),
  'welcome-mat': P(4, ['greet'], press(1, [14, 8], 1)),
  'service-tray': P(5, ['serve'], lift(ALL, [12, 21], 1)),
  'champagne-bucket': P(3, ['chill'], swing(2, [12, 11.5], -8)),
  'pool-ladder': P(5, ['ripple'], rattle(4, [12, 20.5], 1)),
  'pool-skimmer': P(3, ['sweep'], rattle([0, 1], [11.93, 10], 1)),
  'towel-stack': P(4, ['bounce'], lift(1, [12, 12], 1)),
}
