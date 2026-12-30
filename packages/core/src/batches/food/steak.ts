// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  steak: 'food',
  shrimp: 'food',
}

export const recipes: Record<string, Recipe> = {
  steak: (p) => [
    path(
      'M9 4.5C13.5 3 21.5 4.5 21.5 10C21.5 14 17.5 16 13 15.5C10.5 15.3 9.5 17 6.5 17C4 17 2.5 15 2.5 12.5C2.5 8.5 5.5 5.7 9 4.5Z',
    ),
    path('M2.5 12.5L2.5 15.5C2.5 18 4 20 6.5 20C9.5 20 10.5 18.3 13 18.5C17.5 19 21.5 17 21.5 13L21.5 10'),
    poly(
      [
        [8.5, 7.5],
        [16.5, 7.5],
        [16.5, 10],
        [13.75, 10],
        [13.75, 13],
        [11.25, 13],
        [11.25, 10],
        [8.5, 10],
      ],
      [1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2],
      p,
    ),
  ],
  shrimp: () => [
    path(
      'M17 5C14 3 8.5 3.3 5.5 6.5C2.5 9.7 2.5 15 5.5 18C7.5 20 10.5 20.5 13 19.5L12.5 16C10 16.7 7.8 15.2 7.8 12.7C7.8 10.2 9.8 9 12.3 9.3C14.5 9.6 15.8 11 17.8 11C19.5 11 20 9.5 19.5 8C19 6.6 18 5.7 17 5Z',
    ),
    path('M12.5 16L18 14.5C17.1 16.5 17.3 18.8 18.5 21C16.5 20 14.8 19.6 13 19.5'),
    path('M5.5 6.5L8.87 10.14M3.25 12.5L7.8 12.5M5.5 18L8.69 15.1'),
    dot(16, 8),
    path('M19.5 8C21 6.5 21.3 4.5 20.3 2.8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  steak: P(3, ['sizzle'], rattle(ALL, [12, 11.98], 0.9)),
  shrimp: P(5, ['wiggle'], swing(ALL, [12.07, 11.9], 10)),
}
