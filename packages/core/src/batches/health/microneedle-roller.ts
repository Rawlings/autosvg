// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pulse, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'microneedle-roller': 'health',
  'facial-steamer': 'health',
  'skin-analyzer': 'health',
}

export const recipes: Record<string, Recipe> = {
  'microneedle-roller': (p) => [
    round(12, 8, 3.5, p),
    path('M12 2.5V4.5M17.5 8H15.5M6.5 8H8.5M15.9 4.1L14.5 5.5M8.1 4.1L9.5 5.5M15.9 11.9L14.5 10.5M8.1 11.9L9.5 10.5'),
    path('M12 11.5L12 14.5'),
    rect(10.5, 14.5, 3.5, 7, R(1.75, p, 1.75)),
    dot(12, 8),
  ],
  'facial-steamer': (p) => [
    rect(4.5, 15, 15, 6.5, R(3, p, 3.25)),
    poly(
      [
        [8.5, 15],
        [5.5, 10],
        [18.5, 10],
        [15.5, 15],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8.5 7.5C7 6 10 4.5 8.5 3M12 7.5C10.5 6 13.5 4.5 12 3M15.5 7.5C14 6 17 4.5 15.5 3'),
    dot(12, 18.5),
  ],
  'skin-analyzer': (p) => [
    path('M17.5 9C17 5 14 2.5 10.5 2.5S3.5 5.5 3.5 11C3.5 16.5 7 21.5 10.5 21.5'),
    dot(8, 9.5),
    dot(13, 9.5),
    round(15, 15.5, 4.5, p),
    path('M18.25 18.75L21 21.5'),
    dot(15, 15.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'microneedle-roller': P(
    5,
    ['roll'],
    on([0, 1, 4], [12, 8], wave(1, { n: 1, r: 30 })),
    on(ALL, [12, 12], pulse(1, { t: 0.3, w: 0.6, x: 0.8 })),
  ),
  'facial-steamer': P(
    4,
    ['steam'],
    on(2, [12, 7.5], pulse(1, { t: 0, w: 0.8, y: -0.6 })),
    on(3, [12, 18.5], pulse(1, { t: 0.4, w: 0.6, s: 0.6 })),
  ),
  'skin-analyzer': P(
    6,
    ['scan'],
    on([3, 4, 5], [15.75, 16.25], wave(1, { n: 1, x: 0.8, y: -0.8 })),
    on([1, 2], [10.5, 9.5], pulse(1, { t: 0.3, w: 0.4, v: -0.5 })),
  ),
}
