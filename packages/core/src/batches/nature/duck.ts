// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, pline, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  duck: 'nature',
  wolf: 'nature',
  kangaroo: 'nature',
}

export const recipes: Record<string, Recipe> = {
  duck: (p) => [
    path(
      'M6.5 8C6.3 5.5 7.7 4 9.5 4S12.5 5.5 12.5 7.5C12.5 8.8 11.7 9.7 11.7 10.7C11.7 11.5 12.6 12 14 12C16.5 12 18.5 11.3 20.5 10C20.5 14.5 17.5 17.5 12.5 17.5C8.5 17.5 6 15.5 6 13C6 10.8 8 10 8 8.5C8 8.3 7.9 8.1 7.8 8Z',
    ),
    path('M6.5 6.8L3.5 8C3.3 9.3 4.5 9.8 7.57 9.71'),
    dot(9.5, 7),
    path('M9.5 13.5C11 15.3 14 15.3 16 13.5'),
    pline(
      [
        [10, 17.2],
        [10, 20.5],
        [8, 20.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [14, 17.4],
        [14, 20.5],
        [12, 20.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  wolf: () => [
    path(
      'M5.5 21C5.5 16.5 6.5 13.5 8.5 11.5L7.5 6L11 8.5C12.5 7.5 14.5 5 16 3L18.5 5.5L15 9.5L18.5 9.5C18 11.5 16.5 12.8 14.5 13C14.5 16 16 18 17.5 21Z',
    ),
    path('M10.5 11.5L12.5 11'),
  ],
  kangaroo: () => [
    path(
      'M13.5 3L15.5 5.5C17 5.5 19 6.5 20.5 8C20 9.2 18.5 9.3 16.8 9.2C16.3 10.2 16.8 11.5 16.8 13C16.8 15.2 15.5 16.5 14.5 17L15.5 19.5L19 19.5L19 21L12.5 21L11 18C9 20 6 21 2.5 20.5C6 19 7.5 17 8.5 14.5C9.5 11.5 11 9.5 13.2 7.8C13.2 6 13 4.5 13.5 3Z',
    ),
    path('M15.5 11L19 13L19 14.5'),
    path('M9.5 15.5C11 13 14 14 14.5 17'),
    dot(16.5, 7),
  ],
}

export const poses: Record<string, PoseSpec> = {
  duck: P(6, ['rock'], swing(ALL, [12, 20.5], 6)),
  wolf: P(2, ['howl'], swing(ALL, [11, 21], -6)),
  kangaroo: P(4, ['bounce'], lift(ALL, [11.5, 21], 1.5)),
}
