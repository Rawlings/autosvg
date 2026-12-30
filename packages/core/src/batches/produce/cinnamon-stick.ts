// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cinnamon-stick': 'produce',
  'clove-bud': 'produce',
  'peppercorn-sprig': 'produce',
  tamarind: 'produce',
  'drumstick-pod': 'produce',
}

export const recipes: Record<string, Recipe> = {
  'cinnamon-stick': () => [
    path('M15.5 3.5L3.5 15.5C2.5 18 6 21.5 8.5 20.5L20.5 8.5'),
    path('M20.5 8.5C22 6 18 2 15.5 3.5C13.5 5 14.5 8 16.5 8C17.7 8 18.3 7 17.8 6'),
    path('M9 14.5L14 9.5'),
  ],
  'clove-bud': () => [
    path(
      'M4.74 18.31L10.73 9.63L9.91 4.37L12.21 6.3C16.07 1.71 21.43 6.21 17.57 10.8L19.87 12.73L14.56 12.84L7.04 20.24Z',
    ),
    path('M12.21 6.3L12.96 10.85L17.57 10.8'),
  ],
  'peppercorn-sprig': () => [
    path('M10.5 3.5L10.5 21'),
    path(
      'M6.5 8.5C6.5 7.4 7.4 6.5 8.5 6.5C9.6 6.5 10.5 7.4 10.5 8.5C10.5 9.6 9.6 10.5 8.5 10.5C7.4 10.5 6.5 9.6 6.5 8.5ZM10.5 11C10.5 9.9 11.4 9 12.5 9C13.6 9 14.5 9.9 14.5 11C14.5 12.1 13.6 13 12.5 13C11.4 13 10.5 12.1 10.5 11ZM6.5 13.5C6.5 12.4 7.4 11.5 8.5 11.5C9.6 11.5 10.5 12.4 10.5 13.5C10.5 14.6 9.6 15.5 8.5 15.5C7.4 15.5 6.5 14.6 6.5 13.5ZM10.5 16C10.5 14.9 11.4 14 12.5 14C13.6 14 14.5 14.9 14.5 16C14.5 17.1 13.6 18 12.5 18C11.4 18 10.5 17.1 10.5 16ZM6.5 18.5C6.5 17.4 7.4 16.5 8.5 16.5C9.6 16.5 10.5 17.4 10.5 18.5C10.5 19.6 9.6 20.5 8.5 20.5C7.4 20.5 6.5 19.6 6.5 18.5Z',
    ),
    path('M10.5 6C11.5 3 14.5 2 18 3C17 6 14 7.5 10.5 6Z'),
  ],
  tamarind: () => [
    path(
      'M5 6C8 4 11 5 11.5 8C14.5 7.5 17 9 16.5 12C19.5 12 21.5 15 20 18S14.5 21 14 18C11 18.5 8.5 16.5 9.5 13.5C6.5 14 4 11.5 6 9C4 9 3.5 7 5 6Z',
    ),
    path('M5 6L3 3'),
    dot(8.5, 7.5),
    dot(12.5, 12.5),
    dot(17, 16.5),
  ],
  'drumstick-pod': () => [
    path('M9 7C7.5 10 9.5 11.5 7.5 14.5S6 19.5 4.5 21.5C8 20.5 8 18.5 9.5 16.5S10.5 12 11 9.5Z'),
    path('M14 7C13 10 15.5 11 14.5 14S15.5 18.5 16 21.5C18 18.5 16 17 17 14S16.5 9.5 16 7.5Z'),
    path('M3 4.5C8 4.5 10 5 9.88 8.1'),
    path('M3 4.5C8 4.5 14 4 15.06 7.26'),
    path('M14 4C16 2.5 18.5 3 20.5 4.5C18.5 6.5 16 6.5 14 4Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cinnamon-stick': P(3, ['rattle'], rattle(ALL, [12.08, 11.92], 0.8)),
  'clove-bud': P(2, ['bounce'], lift(ALL, [12.3, 12.3], 1)),
  'peppercorn-sprig': P(3, ['sway'], swing(ALL, [10.5, 3.5], 6)),
  tamarind: P(5, ['sway'], swing(ALL, [3, 3], 5)),
  'drumstick-pod': P(5, ['sway'], swing([0, 1], [12, 5], 5)),
}
