// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ankle-boot': 'fashion',
  'chelsea-boot': 'fashion',
  'cowboy-boot': 'fashion',
  'knee-high-boot': 'fashion',
  'thigh-high-boot': 'fashion',
  'snow-boot': 'fashion',
  'combat-boot': 'fashion',
  'work-shoe': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'ankle-boot': () => [
    path(
      'M4.5 5.5L11.5 5.5L11.5 11C12 13 14.5 13.5 16.5 14C19 14.8 20 16 20 18.5L13 18.5C11 18.5 10 16.5 8 16L8 18.5L4.5 18.5Z',
    ),
    path('M8 5.5L8 11'),
  ],
  'chelsea-boot': () => [
    path('M4 6L12 6L12 12.5C12.5 14.5 15 15 17 15.5C19.5 16.3 20.5 17.5 20.5 20.5L4 20.5Z'),
    path('M6.5 6L8.5 13.5L10.5 6'),
    path('M4 18L20.17 18'),
    path('M4 6L4 4L6.5 4L6.5 6'),
  ],
  'cowboy-boot': () => [
    path('M4.5 3Q8.25 7 12 3L11.5 11C12 14 16 14.5 20.5 17.5L20.5 19L12 19L9 16.5L8.5 21L4 21L5 13Z'),
    path('M6.5 8.5Q8.25 11.5 10 8.5'),
  ],
  'knee-high-boot': () => [
    path(
      'M5.5 3L12 3L11.5 9.5L12 15.5C12.5 17.5 18.5 17 18.5 21.5L12.5 21.5L8.5 19.5L8.5 21.5L5.5 21.5L6 14.5L5.5 9.5Z',
    ),
    path('M5.5 5.5L11.8 5.5'),
  ],
  'thigh-high-boot': () => [
    path(
      'M6 2.5L13.5 2.5C12.5 6 11.5 9 11.5 11.5C11.5 13.5 11 14.5 12 16.5L18.5 20.5L18.5 21.5L13.5 21.5L9 18L8 21.5L7 21.5L7.5 16C6 11 6 7 6 2.5Z',
    ),
    path('M6 5.5L12.7 5.5'),
  ],
  'snow-boot': (p) => [
    rect(3.5, 3.5, 10, 4, R(2, p, 2)),
    path('M4.5 7.29L4.5 17L20 17C20 14 17.5 13 15.5 12.5C13.5 12 12.5 11.5 12.5 9.5L12.5 7.29'),
    rect(3, 17, 18, 4, R(2, p, 2)),
    path('M12.6 10.5L10 10.5'),
    path('M13.8 11.93L11 13'),
  ],
  'combat-boot': () => [
    path('M4 3L12 3L12 11.5C12.5 13 15 13.5 17 14C19.5 14.8 20 16 20 18L4 18Z'),
    path('M12 6L9 6'),
    path('M12 9L9 9'),
    path('M12.18 12L9 12'),
    path('M4 18L4 21L7.5 21L7.5 19.5L10 19.5L10 21L14 21L14 19.5L16.5 19.5L16.5 21L20 21L20 18'),
  ],
  'work-shoe': (p) => [
    path('M3.5 6L9.5 6C10 8 12.5 8 13.5 7L15.5 9.5C19 10 21 11.5 21 14.5L3.5 14.5Z'),
    rect(3, 14.5, 18.5, 4, R(1.5, p, 2)),
    path('M15.57 9.51C14.5 11 14.5 13 15 14.5'),
    path('M11.18 7.6L9.5 10.5'),
    path('M13 9.5L11.5 11.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ankle-boot': P(2, ['lift'], lift(ALL, [12.25, 18.5], 1)),
  'chelsea-boot': P(4, ['lift'], lift(ALL, [12.25, 20.5], 1)),
  'cowboy-boot': P(2, ['lift'], lift(ALL, [12.25, 21], 1)),
  'knee-high-boot': P(2, ['lift'], lift(ALL, [12, 21.5], 1)),
  'thigh-high-boot': P(2, ['lift'], lift(ALL, [12.25, 21.5], 1)),
  'snow-boot': P(5, ['lift'], lift(ALL, [12, 21], 1)),
  'combat-boot': P(5, ['press'], press(ALL, [12, 21], 0.8)),
  'work-shoe': P(5, ['press'], press(ALL, [12.25, 18.5], 0.8)),
}
