// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pocket-watch': 'fashion',
  'dive-watch': 'fashion',
  chronograph: 'fashion',
  'pilot-watch': 'fashion',
  'nurse-watch': 'fashion',
  'skeleton-watch': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'pocket-watch': (p) => [
    round(10, 14.5, 7, p),
    round(10, 4, 1.5, p),
    path('M8.5 6.5L11.5 6.5'),
    path('M10 6.5L10 7.5'),
    path('M11.5 3.8C16 3.8 16 8 19.5 8.5S20.5 14 19 16'),
    path('M10 11L10 14.5L12.5 16'),
  ],
  'dive-watch': (p) => [
    round(11, 12, 7.5, p),
    path('M7.5 5.4L7.5 2.5L14.5 2.5L14.5 5.4M7.5 18.6L7.5 21.5L14.5 21.5L14.5 18.6'),
    rect(18.5, 10.5, 2, 3, R(0.5, p, 1)),
    path('M11 7.5L11 10.5'),
    path('M7.5 13.75C8.7 12.5 9.8 12.5 11 13.75S13.3 15 14.5 13.75'),
  ],
  chronograph: (p) => [
    round(11, 12, 7.5, p),
    path('M8 5.1L8 2.5L14 2.5L14 5.1M8 18.9L8 21.5L14 21.5L14 18.9'),
    round(11, 15.5, 2, p),
    path('M11 12L11 7.5'),
    path('M11 12L14 10'),
    path('M16.3 6.7L18.3 4.7M16.3 17.3L18.3 19.3M18.5 12L20.5 12'),
  ],
  'pilot-watch': (p) => [
    round(11, 12, 7.5, p),
    path('M7.5 5.4L8.5 2.5L13.5 2.5L14.5 5.4M7.5 18.6L8.5 21.5L13.5 21.5L14.5 18.6'),
    rect(18.5, 10, 2, 4, R(0.75, p, 1)),
    path('M11 7.5L11 16M7 13L11 11L15 13M9.5 16L12.5 16'),
  ],
  'nurse-watch': (p) => [
    path('M7.5 11.5L9 2.5H15L16.5 11.5'),
    round(12, 15.5, 6, p),
    path('M12 5V8M10.5 6.5H13.5'),
    path('M12 12.5V15.5L14 16.5'),
  ],
  'skeleton-watch': (p) => [
    round(12, 12, 7.5, p),
    path('M9 5.1V2.5H15V5.1M9 18.9V21.5H15V18.9'),
    path(
      'M11.12 8.72L11.26 7.36L12.74 7.36L12.88 8.72L13.7 9.06L14.76 8.2L15.8 9.24L14.94 10.3L15.28 11.12L16.64 11.26L16.64 12.74L15.28 12.88L14.94 13.7L15.8 14.76L14.76 15.8L13.7 14.94L12.88 15.28L12.74 16.64L11.26 16.64L11.12 15.28L10.3 14.94L9.24 15.8L8.2 14.76L9.06 13.7L8.72 12.88L7.36 12.74L7.36 11.26L8.72 11.12L9.06 10.3L8.2 9.24L9.24 8.2L10.3 9.06Z',
    ),
    dot(12, 12),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pocket-watch': P(6, ['swing'], swing(ALL, [10, 3.8], 8)),
  'dive-watch': P(
    5,
    ['ripple'],
    on(4, [11, 13.75], wave(1, { n: 2, x: 1 })),
    on(3, [11, 10.5], wave(1, { n: 1, r: 20 })),
  ),
  chronograph: P(
    6,
    ['sweep'],
    on(3, [11, 12], wave(1, { n: 1, r: 25 })),
    on(2, [11, 15.5], pulse(1, { t: 0.3, w: 0.6, s: 0.12 })),
  ),
  'pilot-watch': P(
    4,
    ['bank'],
    on(3, [11, 12], wave(1, { n: 1, r: 12 })),
    on(2, [19.5, 12], pulse(1, { t: 0.2, w: 0.6, x: 0.6 })),
  ),
  'nurse-watch': P(4, ['swing'], swing(ALL, [12, 2.5], 8)),
  'skeleton-watch': P(
    4,
    ['spin'],
    on(2, [12, 12], wave(1, { n: 1, r: 25 })),
    on(3, [12, 12], pulse(1, { t: 0.3, w: 0.6, s: 0.3 })),
  ),
}
