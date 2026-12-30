// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hydration-vest': 'fashion',
  'headlamp-band': 'fashion',
  'shin-guard': 'fashion',
  'wrist-guard': 'fashion',
  'ear-protector': 'fashion',
  'chest-guard': 'fashion',
  'reflective-vest': 'fashion',
  'climbing-harness': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'hydration-vest': (p) => [
    path('M5.5 3L9 3C9 6 10 7.5 12 7.5S15 6 15 3L18.5 3L18.5 9L20 12L20 21.5L4 21.5L4 12L5.5 9Z'),
    rect(6.5, 11.5, 4, 7, R(1.5, p, 2)),
    rect(13.5, 11.5, 4, 7, R(1.5, p, 2)),
    path('M10.5 15L13.5 15'),
    path('M8.4 11.5L8.4 9'),
    path('M15.6 11.5L15.6 9'),
  ],
  'headlamp-band': (p) => [
    path('M7.5 11.5C4.8 10.8 3 9.5 3 8C3 5.6 7 3.5 12 3.5S21 5.6 21 8C21 9.5 19.2 10.8 16.5 11.5'),
    rect(7.5, 9, 9, 8, R(2.5, p, 4)),
    round(12, 13, 2, p),
    path('M5.5 18.5L3.5 21'),
    path('M12 19.5L12 21.5'),
    path('M18.5 18.5L20.5 21'),
  ],
  'shin-guard': () => [
    path('M7.5 4C10.5 2 13.5 2 16.5 4C17 10 16 15.5 14.5 21.5L9.5 21.5C8 15.5 7 10 7.5 4Z'),
    path('M12 7L12 18'),
    path('M3.5 8.5L7.39 8.5'),
    path('M16.61 8.5L20.5 8.5'),
    path('M4.5 16L8.29 16'),
    path('M15.71 16L19.5 16'),
  ],
  'wrist-guard': (p) => [
    path('M9 21L9 14.5L6 11C4.8 9.5 6.7 7.8 8 9L10 11L10 3L18 3L18 21Z'),
    rect(12.5, 10.5, 3, 8, R(1.5, p, 1.5)),
    path('M10 7L18 7'),
    path('M12.7 3L12.7 7M15.4 3L15.4 7'),
    path('M9 16L12.5 16'),
    path('M15.5 16L18 16'),
  ],
  'ear-protector': (p) => [
    path('M5.5 12L5.5 10.5C5.5 6 8.4 3 12 3S18.5 6 18.5 10.5L18.5 12'),
    rect(3, 12, 5.5, 9, R(2.5, p, 2.75)),
    rect(15.5, 12, 5.5, 9, R(2.5, p, 2.75)),
  ],
  'chest-guard': () => [
    path(
      'M4.5 3.5L8 3.5C8 6 9.8 7.5 12 7.5S16 6 16 3.5L19.5 3.5L19.5 10.5L17.5 13.5L17.5 20.5C14 21.8 10 21.8 6.5 20.5L6.5 13.5L4.5 10.5Z',
    ),
    path('M7 11C8.5 13 10.5 13 12 11C13.5 13 15.5 13 17 11'),
    path('M12 11L12 21.48'),
    path('M6.5 16.5L17.5 16.5'),
  ],
  'reflective-vest': () => [
    path('M8 3L4.5 5L4.5 21.5L19.5 21.5L19.5 5L16 3L12 10.5Z'),
    path('M12 10.5L12 21.5'),
    path('M4.5 13.5L19.5 13.5'),
    path('M4.5 17.5L19.5 17.5'),
  ],
  'climbing-harness': () => [
    path('M3 3.5C7 5.3 17 5.3 21 3.5L21 7.5C17 9.3 7 9.3 3 7.5Z'),
    path('M3 17C3 15 5 13.5 7.5 13.5S12 15 12 17S10 20.5 7.5 20.5S3 19 3 17Z'),
    path('M12 17C12 15 14 13.5 16.5 13.5S21 15 21 17S19 20.5 16.5 20.5S12 19 12 17Z'),
    path('M6.02 8.36L7 13.5'),
    path('M17.98 8.36L17 13.5'),
    path('M12 8.85L12 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hydration-vest': P(6, ['lift'], lift(ALL, [12, 21.5], 1)),
  'headlamp-band': P(6, ['pop'], pop([3, 4, 5], [12, 13], 0.15)),
  'shin-guard': P(6, ['press'], press(ALL, [12, 12], 0.8)),
  'wrist-guard': P(6, ['swing'], swing(ALL, [13.5, 21], 8)),
  'ear-protector': P(3, ['press'], press([1, 2], [12, 16], 0.8)),
  'chest-guard': P(4, ['press'], press(ALL, [12, 12.49], 0.8)),
  'reflective-vest': P(4, ['pop'], pop([2, 3], [12, 15.5], 0.08)),
  'climbing-harness': P(6, ['swing'], swing(ALL, [12, 3], 7)),
}
