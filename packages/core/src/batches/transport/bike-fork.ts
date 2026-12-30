// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bike-fork': 'transport',
  'bike-frame': 'transport',
  'handlebar-stem': 'transport',
  'seat-post': 'transport',
  'bike-hub': 'transport',
  'quick-release-skewer': 'transport',
  'bike-bell-lever': 'transport',
  'tire-lever': 'transport',
  'chain-breaker-tool': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'bike-fork': () => [
    path(
      'M10.5 2.5L13.5 2.5L13.5 8C16.5 8 17.5 9.5 17.5 12C17.5 15 18 18.5 19.5 21L16.5 21C15.5 18.5 14.5 15 14.5 12C14.5 11 13.5 10.5 12 10.5S9.5 11 9.5 12C9.5 15 8.5 18.5 7.5 21L4.5 21C6 18.5 6.5 15 6.5 12C6.5 9.5 7.5 8 10.5 8Z',
    ),
    path('M10.5 5L13.5 5'),
  ],
  'bike-frame': (p) => [
    path('M9 8L17 7.5L18 10.5L11 17L5 17L9 8L11 17'),
    path('M9 8L8.3 5.5M6.5 5.5L10.5 5.5'),
    path('M17 7.5L16.5 5L18.5 5'),
    path('M18 10.5L19.2 15.5'),
    round(4, 17, 1.5, p),
    round(19.5, 17, 1.5, p),
  ],
  'handlebar-stem': (p) => [
    rect(3, 8.5, 6, 12, R(1.5, p, 3)),
    round(17, 7.5, 4.5, p),
    round(17, 7.5, 1.5, p),
    path('M9 10L12.63 6.41'),
    path('M9 16L17.98 11.89'),
  ],
  'seat-post': (p) => [
    path('M3.5 5.5C3.5 4 5 3.5 7 3.5C9 3.5 11 5 15 5L19.5 5A1.5 1.5 0 0 1 19.5 8L8 8C5 8 3.5 7 3.5 5.5Z'),
    rect(10.5, 8, 3.5, 13.5, R(1, p, 1.75)),
    path('M10.5 15.5L12.5 15.5'),
    path('M10.5 18.5L12.5 18.5'),
  ],
  'bike-hub': (p) => [
    rect(5.5, 3.5, 3, 17, R(1.5, p, 1.5)),
    rect(15.5, 3.5, 3, 17, R(1.5, p, 1.5)),
    path('M8.5 8.5C10.5 11 13.5 11 15.5 8.5M8.5 15.5C10.5 13 13.5 13 15.5 15.5'),
    path('M2.5 12L5.5 12'),
    path('M18.5 12L21.5 12'),
  ],
  'quick-release-skewer': (p) => [
    path('M3.3 14.4C2 10.5 3 6.5 6.5 5C8 4.5 9 6 8 7C6 9 5.5 11 5.7 14.4'),
    round(4.5, 16, 2, p),
    path('M6.5 16L17 16'),
    path('M9 13.5L10.5 18.5M12.5 13.5L14 18.5'),
    poly(
      [
        [17, 13],
        [21, 14.5],
        [21, 17.5],
        [17, 19],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'bike-bell-lever': (p) => [
    path('M3.5 13.5C3.5 10 6 7 9 7S14.5 10 14.5 13.5Z'),
    path('M9 13.5L9 18.5'),
    path('M2.5 18.5L14.5 18.5'),
    rect(14.5, 16.5, 7, 4, R(2, p, 2)),
    path('M14.24 11.5L16 11.5C17.5 11.5 18.5 10.5 18.5 9'),
    path('M9 3.5L9 4.5M3.5 7.5L2.5 6M14.5 7.5L16 6'),
  ],
  'tire-lever': () => [
    path(
      'M3.6 14.62L11.73 6.49C13.01 5.22 13.15 3.94 12.51 2.6C11.87 1.12 13.71 -0.02 14.7 1.4C16.4 3.94 16.33 6.84 14.21 8.96L9.61 13.56L6.99 13.07L7.49 15.68L6.08 17.1A1.75 1.75 -45 0 1 3.6 14.62Z',
    ),
    path(
      'M8.9 19.92L17.04 11.79C18.31 10.52 18.45 9.25 17.81 7.9C17.18 6.42 19.02 5.29 20.01 6.7C21.7 9.25 21.63 12.15 19.51 14.27L14.91 18.86L12.3 18.37L12.79 20.99L11.38 22.4A1.75 1.75 -45 0 1 8.9 19.92Z',
    ),
  ],
  'chain-breaker-tool': () => [
    path(
      'M7 8.5C8.5 8.5 9 9.7 10 9.7S11.5 8.5 13 8.5A3 3 0 0 1 13 14.5C11.5 14.5 11 13.3 10 13.3S8.5 14.5 7 14.5A3 3 0 0 1 7 8.5Z',
    ),
    dot(7, 11.5),
    dot(13, 11.5),
    path('M2.5 4.5L2.5 17.5C2.5 19 3.5 20 5 20L16 20C17.5 20 18.5 19 18.5 17.5L18.5 4.5'),
    path('M16 11.5L21.5 11.5'),
    path('M21.5 7.5L21.5 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bike-fork': P(2, ['swing'], swing(ALL, [12, 3], 9)),
  'bike-frame': P(6, ['rattle'], rattle(ALL, [11.75, 18.5], 0.8)),
  'handlebar-stem': P(5, ['press'], press(ALL, [3, 11.75], 0.8)),
  'seat-post': P(4, ['lift'], lift(ALL, [12.25, 21.5], 1)),
  'bike-hub': P(
    5,
    ['spin'],
    on(ALL, [12, 12], wave(1, { n: 2, r: 6 })),
    on([3, 4], [12, 12], pulse(1, { t: 0.2, w: 0.7, x: 0.9 })),
  ),
  'quick-release-skewer': P(5, ['swing'], swing(0, [4.5, 16], 24)),
  'bike-bell-lever': P(6, ['rattle'], rattle([0, 5], [9.25, 8.5], 1), swing(4, [14.5, 11.5], 12)),
  'tire-lever': P(2, ['swing'], swing(0, [9.5, 16.5], 10)),
  'chain-breaker-tool': P(6, ['press'], on([4, 5], [18.75, 11.5], pulse(1, { t: 0.1, w: 0.8, x: -1 }))),
}
