// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tea-bag': 'tools',
  'tea-infuser': 'tools',
  'tea-strainer': 'tools',
  'tea-caddy': 'tools',
  'tea-cosy': 'tools',
  'teacup-saucer': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'tea-bag': (p) => [
    poly(
      [
        [3.5, 11.5],
        [6.5, 8.5],
        [11.5, 8.5],
        [14.5, 11.5],
        [14.5, 21],
        [3.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9 8.5C9 2 18 2 18 8.5'),
    rect(15.5, 8.5, 5, 5, R(1, p, 2.5)),
    path('M9 13C12 14.5 12 17 9 18.5C6 17 6 14.5 9 13Z'),
  ],
  'tea-infuser': (p) => [
    round(9.5, 15.5, 6, p),
    path('M3.5 15.5L15.5 15.5'),
    poly(
      [
        [12.8, 5.56],
        [15.1, 7.49],
        [12.2, 10.94],
        [9.9, 9.01],
      ],
      [1.4, 1.4, 1.4, 1.4],
      p,
    ),
    poly(
      [
        [15.8, 2.56],
        [18.1, 4.49],
        [15.2, 7.94],
        [12.9, 6.01],
      ],
      [1.4, 1.4, 1.4, 1.4],
      p,
    ),
    path('M16.91 3.49C18.5 1.5 22 3.5 20.5 7'),
    dot(7, 18),
    dot(9.5, 19),
    dot(12, 18),
  ],
  'tea-strainer': (p) => [
    path('M3 6.5L15 6.5C15 11 12.5 14.5 9 14.5S3 11 3 6.5Z'),
    rect(15, 5.5, 6.5, 2, R(1, p, 1)),
    path('M3.6 10L14.4 10'),
    path('M9 6.5L9 14.5'),
    dot(9, 18),
  ],
  'tea-caddy': (p) => [
    rect(7.5, 3, 9, 3.5, R(1, p, 1.75)),
    rect(6, 6.5, 12, 14.5, R(2, p, 6)),
    path('M12 10C15.5 12 15.5 15.5 12 17.5C8.5 15.5 8.5 12 12 10Z'),
    path('M12 14L12 17.5'),
  ],
  'tea-cosy': (p) => [
    path('M5 21L5 14C5 9.5 8 7 12 7S19 9.5 19 14L19 21Z'),
    round(12, 5, 2, p),
    path('M5 18C3.5 17 3 15 2.5 13L4.5 13L5 14.5'),
    path('M19 13.5C22.5 13.5 22.5 18 19 18'),
    path('M5 18L19 18'),
  ],
  'teacup-saucer': () => [
    path('M5 9L17.5 9C17.5 13.5 15 16.5 11.25 16.5S5 13.5 5 9Z'),
    path('M17.45 10.04C21.5 9 21.5 15 15.89 14.31'),
    path('M3.5 18.5L19.5 18.5C18 20.5 17 21 15.5 21L7.5 21C6 21 5 20.5 3.5 18.5Z'),
    path('M9.5 3L9.5 6'),
    path('M13.5 3L13.5 6'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tea-bag': P(4, ['swing'], swing([1, 2], [9, 8.5], 8)),
  'tea-infuser': P(8, ['swing'], swing(ALL, [20, 4], 6)),
  'tea-strainer': P(5, ['rattle'], rattle([0, 1, 2, 3], [12.25, 10], 0.9)),
  'tea-caddy': P(4, ['lift'], lift(0, [12, 4.75], 1)),
  'tea-cosy': P(5, ['lift'], lift([0, 1], [12, 12], 1)),
  'teacup-saucer': P(5, ['lift'], lift([3, 4], [11.5, 4.5], 1)),
}
