// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pulse, wave } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'body-mist': 'beauty',
  'glitter-jar': 'beauty',
  'temporary-tattoo': 'beauty',
  'face-paint-kit': 'beauty',
  'thinning-shears': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'body-mist': (p) => [
    rect(3, 9, 9, 12.5, R(3, p, 4.5)),
    rect(5, 5.5, 5, 3.5, R(0.75, p, 1.75)),
    path('M5.5 3L8.5 3L8.5 5.5'),
    path('M14 4C15 5 15 7 14 8M16.75 3C18.5 5 18.5 7 16.75 9M19.75 2.5C22 5 20.5 8 19.75 9.5'),
    path('M3 15L12 15'),
  ],
  'glitter-jar': (p) => [
    rect(5.5, 7, 13, 14.5, R(3.5, p, 6.5)),
    rect(7, 2.5, 10, 4.5, R(1, p, 2.25)),
    path('M10 10C10.4 12 11 12.6 13 13C11 13.4 10.4 14 10 16C9.6 14 9 13.4 7 13C9 12.6 9.6 12 10 10Z'),
    dot(15.5, 11),
    dot(14.5, 17.5),
    dot(9.5, 18.5),
  ],
  'temporary-tattoo': () => [
    path(
      'M2.5 20.5V16C5 13.5 6 9 7.5 4.5C8.25 2.5 12.5 2.75 13 5L11 8.5C12 9.75 12.5 11 12.5 13C15.5 9.5 21.5 11 21.5 16C21.5 19.5 18 20.5 14 20.5Z',
    ),
    path(
      'M16 18C14.25 16.9 13.75 16.1 13.75 15.25C13.75 14 15.5 13.75 16 14.75C16.5 13.75 18.25 14 18.25 15.25C18.25 16.1 17.75 16.9 16 18Z',
    ),
  ],
  'face-paint-kit': (p) => [
    round(10.5, 13.5, 7.5, p),
    dot(8, 11.5),
    dot(12.5, 11.5),
    path('M8 16.5C9.25 18 11.25 18 12.5 16.5M5 13.5L7 14M5.5 15.75L7.25 15.5'),
    path('M21.5 2.5L17.5 7'),
    path('M17.5 7C18 9.5 16 11 13.25 10.5C14.5 9 14 6.5 17.5 7Z'),
  ],
  'thinning-shears': (p) => [
    round(6, 18, 3, p),
    round(18, 18, 3, p),
    path('M8.1 15.9L19 3'),
    path('M15.9 15.9L5 3'),
    path('M7 5.4L9 3.75M9 7.75L11 6M13 6L15 7.75'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'body-mist': P(
    5,
    ['spray'],
    on(3, [14, 6], pulse(1, { t: 0.2, w: 0.8, x: 0.8 })),
    on([1, 2], [7.5, 9], pulse(1, { t: 0, w: 0.5, y: 0.8 })),
  ),
  'glitter-jar': P(
    6,
    ['glitter'],
    on(2, [10, 13], pulse(1, { t: 0, w: 0.6, s: 0.2 })),
    on([3, 4, 5], [12.5, 14.75], pulse(1, { t: 0.3, w: 0.7, y: 0.8 })),
  ),
  'temporary-tattoo': P(
    2,
    ['flex'],
    on(ALL, [2.5, 20.5], pulse(1, { t: 0, w: 0.7, r: -5 })),
    on(1, [16, 16.07], pulse(1, { t: 0.3, w: 0.6, s: 0.18 })),
  ),
  'face-paint-kit': P(
    6,
    ['paint'],
    on([4, 5], [17.38, 6.55], wave(1, { n: 2, x: -0.8, y: 0.8 })),
    on([0, 1, 2, 3], [10.5, 13.5], pulse(1, { t: 0.4, w: 0.6, s: 0.03 })),
  ),
  'thinning-shears': P(
    5,
    ['snip'],
    on([0, 2], [12, 11], pulse(1, { t: 0, w: 0.6, r: 6 })),
    on([1, 3], [12, 11], pulse(1, { t: 0, w: 0.6, r: -6 })),
    on(4, [12, 11], pulse(1, { t: 0.15, w: 0.6, r: -6 })),
  ),
}
