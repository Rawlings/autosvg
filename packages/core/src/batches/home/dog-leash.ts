// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dog-leash': 'home',
  'dog-harness': 'home',
  'chew-bone': 'home',
  'rope-toy': 'home',
  'tennis-launcher': 'home',
  'hamster-wheel': 'home',
  'aquarium-filter': 'home',
  'aquarium-net': 'home',
  'heat-lamp': 'home',
  'reptile-tank': 'home',
}

export const recipes: Record<string, Recipe> = {
  'dog-leash': (p) => [
    path('M8.5 10C5 11 3 8.8 3.3 6S6.5 3 9 4S11.3 8.5 8.5 10Z'),
    path('M8.5 10C6 14.5 9 17.5 12 14.5S17 11 17 14.5'),
    rect(15.5, 14.5, 3, 4, R(1, p, 1.5)),
    path('M17 18.5C17 22.5 22.5 21 20 18.5'),
  ],
  'dog-harness': (p) => [
    path(
      'M7.5 3.5C7.5 7.5 9.5 9.5 12 9.5S16.5 7.5 16.5 3.5H19C19 8 19.5 10 21 11.5V18C21 19.5 20 20.5 18.5 20C14.5 18.5 9.5 18.5 5.5 20C4 20.5 3 19.5 3 18V11.5C4.5 10 5 8 5 3.5Z',
    ),
    round(12, 15.5, 1.5, p),
    dot(9.5, 13.5),
    dot(12, 12.5),
    dot(14.5, 13.5),
  ],
  'chew-bone': () => [
    path(
      'M8 9.5H11C11.5 11.5 13.5 11.5 14 9.5H16C15.5 6 17 4.5 18.8 5S21 7 20 9C22 10 22 12 20.5 12.5C22 14 21 16 20 16.5C21 18.5 19.5 19 18 19S15.5 17.5 16 14.5H8C8.5 18 7 19.5 5.2 19S3 17 4 15C2 14 2 12.5 3.5 11.5C2 10 3 8 4 7.5C3 5.5 4.5 5 6 5S8.5 6.5 8 9.5Z',
    ),
  ],
  'rope-toy': (p) => [
    round(7, 17, 3, p),
    round(17, 7, 3, p),
    path('M7.46 14.04C8 10 11.5 12 12 8.5C12.3 7.8 13 7 14 7M10.2 16.5C14 16 12 12.5 15.5 12C16.2 11.7 17 11 17 10'),
    path('M4.88 19.12L2.8 21.2'),
    path('M4 17L2.5 17.5'),
    path('M7 20L6.5 21.5M17 3.8L17.5 2.5M19.2 4.8L21.2 2.8M20.2 7L21.5 6.5'),
  ],
  'tennis-launcher': (p) => [
    rect(3, 13, 11, 6.5, R(2, p, 3.25)),
    poly(
      [
        [8.64, 10.91],
        [15.53, 5.12],
        [18.43, 8.57],
        [11.53, 14.35],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(18.5, 5, 2.5, p),
    path('M17.09 2.93C18.5 4.5 19 5.5 20.88 5.76'),
    round(6, 20.5, 1, p),
    round(11, 20.5, 1, p),
  ],
  'hamster-wheel': (p) => [
    round(12, 11, 8.5, p),
    path(
      'M7.5 15.5C7.5 12.5 9.5 10.5 12.5 10.5C13 9.5 14.5 9.5 14.8 10.8C16.3 11.3 17 12.5 16.8 13.5C16 15 15 15.5 13.5 15.5Z',
    ),
    dot(15, 12.5),
    path('M7.5 18.2L5.5 21.5M16.5 18.2L18.5 21.5M4 21.5H20'),
  ],
  'aquarium-filter': (p) => [
    path('M2.5 8V19.5C2.5 20.6 3.4 21.5 4.5 21.5H19.5C20.6 21.5 21.5 20.6 21.5 19.5V8'),
    path('M2.5 11C4.5 9.8 6.5 12.2 9 11M17 11C18.5 9.8 20 12 21.5 11'),
    rect(9, 3, 8, 10, R(1.5, p, 4)),
    path('M11 13L11 18.5'),
    path('M9.5 16H12.5M9.5 18.5H12.5'),
    path('M14.5 6.5H14.6M14.5 9.5H14.6'),
  ],
  'aquarium-net': (p) => [
    rect(3, 3, 12, 10, R(3, p, 5)),
    path('M3.06 10.59C5 18 12 18.5 13.74 12.44'),
    path('M7 3L7 15.9M11 3L11 16.2M3 8L15 8'),
    path('M14.5 11.5L21 20.5'),
  ],
  'heat-lamp': () => [
    path('M12 2.5L12 5'),
    path('M5 12C5 8 8 5 12 5S19 8 19 12Z'),
    path('M9 12C9 16 15 16 15 12'),
    path('M6.5 15C5 17 8 19 6.5 21.5'),
    path('M12 17.5C10.5 19 13.5 20 12 21.5'),
    path('M17.5 15C16 17 19 19 17.5 21.5'),
  ],
  'reptile-tank': (p) => [
    rect(2.5, 6.5, 19, 14.5, R(2, p, 7.25)),
    path('M4 3.5L20 3.5M6 3.5L6 6.5M18 3.5L18 6.5'),
    path('M6 17C9 18 9 13 12 13C13 11.5 15.5 11.5 17.5 13C16 14.5 14 15 13 14.5C12 17 9 19 6 17Z'),
    path('M10.61 13.44L9.5 11M14 14.5L15 17.5'),
    dot(15.5, 13),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dog-leash': P(4, ['swing'], swing(ALL, [3.27, 3.45], 4)),
  'dog-harness': P(5, ['rattle'], swing(ALL, [12, 3.5], 5)),
  'chew-bone': P(1, ['chew'], swing(ALL, [12, 12], 8)),
  'rope-toy': P(6, ['shake'], swing(ALL, [12, 12], 10)),
  'tennis-launcher': P(6, ['pop'], lift([2, 3], [18.5, 5], 1.2)),
  'hamster-wheel': P(4, ['spin'], rattle([1, 2], [12.17, 12.64], 0.8)),
  'aquarium-filter': P(6, ['bubble'], rattle(1, [12, 10.99], 0.8)),
  'aquarium-net': P(4, ['scoop'], swing(ALL, [21, 20.5], 8)),
  'heat-lamp': P(6, ['glow'], pop(2, [12, 12], 0.12)),
  'reptile-tank': P(5, ['crawl'], rattle([2, 3, 4], [11.75, 14.41], 0.8)),
}
