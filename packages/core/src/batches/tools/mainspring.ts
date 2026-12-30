// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pulse, wave } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  mainspring: 'tools',
  escapement: 'tools',
  'balance-wheel': 'tools',
  'watch-display-cushion': 'tools',
}

export const recipes: Record<string, Recipe> = {
  mainspring: (p) => [
    round(12, 12, 9.5, p),
    path('M11.25 12A1.25 1.25 0 0 1 13.75 12A2.5 2.5 0 0 1 8.75 12A3.75 3.75 0 0 1 16.25 12A5 5 0 0 1 6.25 12'),
  ],
  escapement: () => [
    path(
      'M12 11.3L12.42 9.51L14.47 12.1L15.86 10.9L15.99 14.2L17.82 14.05L15.99 16.8L17.56 17.75L14.47 18.9L15.18 20.59L12 19.7L11.58 21.49L9.53 18.9L8.14 20.1L8.01 16.8L6.18 16.95L8.01 14.2L6.44 13.25L9.53 12.1L8.82 10.41Z',
    ),
    dot(12, 15.5),
    path('M7.5 10.5L4.5 9.5C5 6 8 4 12 4S19 6 19.5 9.5L15.86 10.9'),
    path('M12 4L12 2.5'),
  ],
  'balance-wheel': (p) => [
    round(12, 12, 7.5, p),
    path('M12 4.5V2.5M12 19.5V21.5M4.5 12H2.5M19.5 12H21.5'),
    path('M11 12A1.25 1.25 0 0 1 13.5 12A2.5 2.5 0 0 1 8.5 12'),
    path('M8.5 12L4.5 12'),
  ],
  'watch-display-cushion': (p) => [
    path('M4.5 5.5C9 4 15 4 19.5 5.5C21 9.5 21 14.5 19.5 18.5C15 20 9 20 4.5 18.5C3 14.5 3 9.5 4.5 5.5Z'),
    round(12, 12, 3.5, p),
    path('M10 9.2V4.4M14 9.2V4.4M10 14.8V19.6M14 14.8V19.6'),
    path('M12 10.5V12H13.25'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  mainspring: P(
    2,
    ['wind'],
    on(1, [12, 12], wave(1, { n: 1, r: 40 })),
    on(0, [12, 12], pulse(1, { t: 0.4, w: 0.6, s: 0.02 })),
  ),
  escapement: P(
    4,
    ['tick'],
    on([0, 1], [12, 15.5], wave(1, { n: 2, r: 12 })),
    on([2, 3], [12, 4], pulse(1, { t: 0.25, w: 0.7, r: -9 })),
  ),
  'balance-wheel': P(
    4,
    ['spin'],
    on([0, 1], [12, 12], wave(1, { n: 2, r: 25 })),
    on(2, [11.5, 12], pulse(1, { t: 0.2, w: 0.7, s: 0.12 })),
  ),
  'watch-display-cushion': P(
    4,
    ['press'],
    on(0, [12, 12], pulse(1, { t: 0, w: 0.6, s: 0.03 })),
    on(3, [12, 12], wave(1, { n: 1, r: 25 })),
  ),
}
