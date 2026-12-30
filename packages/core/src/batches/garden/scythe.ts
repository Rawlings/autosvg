// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  scythe: 'garden',
  hoe: 'garden',
}

export const recipes: Record<string, Recipe> = {
  scythe: () => [
    path('M17 3.5C12 2.5 6 5 3 11C6.5 8 11.5 6.5 16.5 8Z'),
    path('M17 3.5C16 9 18 12 16 15S14.5 19 14.5 21'),
    path('M16.79 8.98L20.5 9.5'),
    path('M16 15L12 14'),
  ],
  hoe: (p) => [
    path('M3.5 20.5L17 5.5'),
    path('M17 5.5L18.5 4C20 4 20.5 5 20.73 7.02'),
    poly(
      [
        [18.5, 8.5],
        [21.5, 6.5],
        [21, 14.5],
        [16.5, 12.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  scythe: P(4, ['swing'], swing(ALL, [11.75, 21], 8)),
  hoe: P(3, ['press'], press(ALL, [3.5, 20.5], 1)),
}
