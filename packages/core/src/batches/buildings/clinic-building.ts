// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'clinic-building': 'buildings',
  'pharmacy-storefront': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'clinic-building': (p) => [
    poly(
      [
        [3, 21],
        [3, 10],
        [8, 10],
        [8, 3],
        [16, 3],
        [16, 10],
        [21, 10],
        [21, 21],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M12 6L12 11'),
    path('M9.5 8.5L14.5 8.5'),
    pline(
      [
        [9.5, 21],
        [9.5, 15.5],
        [14.5, 15.5],
        [14.5, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'pharmacy-storefront': (p) => [
    poly(
      [
        [5, 3],
        [19, 3],
        [21, 8],
        [3, 8],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path(
      'M3.84 7.77C2.5 10.8 7.5 10.8 7.5 8C7.5 10.5 12 10.5 12 8C12 10.5 16.5 10.5 16.5 8C16.5 10.8 21.5 10.8 20.16 7.77',
    ),
    pline(
      [
        [4.5, 10],
        [4.5, 21],
        [19.5, 21],
        [19.5, 10],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M12 12.5L12 18.5'),
    path('M9 15.5L15 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'clinic-building': P(4, ['pop'], pop([1, 2], [12, 8.5], 0.15)),
  'pharmacy-storefront': P(5, ['pop'], pop([3, 4], [12, 15.5], 0.15)),
}
