// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  moccasin: 'fashion',
  'baby-bootie': 'fashion',
  snowshoe: 'fashion',
  'swim-shoe': 'fashion',
  'orthopedic-boot': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  moccasin: () => [
    path('M3 7.5C5 9.5 8.5 9.5 10.5 8C13 9.5 21.5 10 21.5 14.5C21.5 16 20.5 17 19 17L5 17C3.5 17 2.5 16 2.5 14Z'),
    path('M10.5 8C11 11.5 17 13 20.65 12.3'),
    path('M4.67 8.6L4 12.5'),
    path('M7 9.07L6.8 12.8'),
    path('M9.42 8.61L9.8 12.5'),
  ],
  'baby-bootie': () => [
    path(
      'M6 3.5L13 3.5L12.5 10C13 13 19.5 12.5 19.5 17C19.5 19.5 18 20.5 16 20.5L8.5 20.5C5.5 20.5 4.5 18.5 5 16C5.5 13.5 6.5 12 6.5 9Z',
    ),
    path('M6.32 7L12.7 7'),
    path('M10.5 7C8 5 6.5 8.5 10.5 7C14.5 8.5 13 5 10.5 7Z'),
    path('M10.5 7L9 11'),
    path('M10.5 7L12.63 10.45'),
  ],
  snowshoe: () => [
    path(
      'M16.45 4.72C13.58 2.71 10.51 3.61 8.22 6.89C5.92 10.16 6.54 13.65 6.62 17.37L4.9 19.82L6.21 20.74L7.93 18.28C11.45 17.09 14.93 16.47 17.23 13.2C19.52 9.92 19.32 6.73 16.45 4.72Z',
    ),
    path('M9.94 4.99L18.43 10.92'),
    path('M6.69 10.61L14.26 15.9'),
    path('M12.52 6.85L8.79 12.17'),
    path('M15.79 9.14L12.06 14.47'),
  ],
  'swim-shoe': () => [
    path('M3 4C5 6.5 8.5 7 10.5 5L14 9C17 10.5 21.5 11 21.5 14.5L3 14.5Z'),
    dot(8, 11.5),
    dot(11.5, 11.5),
    dot(15, 11.5),
    path('M2.5 19Q5 16.5 7.5 19Q10 21 12 19Q14.5 16.5 17 19Q19.5 21 21.5 19'),
  ],
  'orthopedic-boot': () => [
    path('M5 3L13 3L13 12C13.5 14 20 14 20 18L20 18.5L5 18.5Z'),
    path('M4 18.5L20.5 18.5C18 22.5 7 22.5 4 18.5Z'),
    path('M5 6L13 6'),
    path('M5 10L13 10'),
    path('M12 14L9 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  moccasin: P(5, ['lift'], lift(ALL, [12, 17], 1)),
  'baby-bootie': P(5, ['rattle'], rattle(ALL, [12.19, 20.5], 0.8)),
  snowshoe: P(5, ['swing'], swing(ALL, [11.85, 12.2], 5)),
  'swim-shoe': P(5, ['lift'], lift([0, 1, 2, 3], [12.25, 14.5], 1)),
  'orthopedic-boot': P(5, ['press'], press(ALL, [12.25, 21.5], 0.8)),
}
