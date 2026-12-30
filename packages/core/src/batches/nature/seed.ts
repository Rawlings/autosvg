// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  seed: 'nature',
  'germinating-seed': 'nature',
}

export const recipes: Record<string, Recipe> = {
  seed: () => [
    path(
      'M15.04 3.29C14.58 6.17 14.72 8.64 13.44 10.17C12.28 11.55 10.31 11.72 8.93 10.56S7.38 7.43 8.53 6.06C9.82 4.52 12.28 4.24 15.04 3.29Z',
    ),
    path(
      'M2.96 12.96C5.79 13.67 8.27 13.74 9.68 15.16C10.95 16.43 10.95 18.41 9.68 19.68S6.43 20.95 5.16 19.68C3.74 18.27 3.67 15.79 2.96 12.96Z',
    ),
    path(
      'M21.33 15.21C19.3 17.3 18 19.41 16.07 19.93C14.33 20.39 12.62 19.4 12.15 17.66S12.68 14.21 14.42 13.75C16.35 13.23 18.53 14.4 21.33 15.21Z',
    ),
    path('M13.11 5.58L10.54 8.65'),
    path('M5.09 15.09L7.91 17.91'),
    path('M18.43 15.98L14.57 17.02'),
  ],
  'germinating-seed': () => [
    path('M3 11L21 11'),
    path('M12 14C14 14 15.5 15 15.5 16.5S14 19 12 19S8.5 18 8.5 16.5S10 14 12 14Z'),
    path('M12 14V7'),
    path('M12 7C12 4.5 10 3 7.5 3C7.5 5.5 9.5 7 12 7Z'),
    path('M12 7C12 5 14 4 16.5 4C16.5 6 14.5 7 12 7Z'),
    path('M12 19C12 20.5 13.5 20.5 13.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  seed: P(
    6,
    ['wobble'],
    rattle([0, 3], [11.4, 7.31], 0.8),
    swing([1, 4], [6.5, 16.5], 8),
    swing([2, 5], [16.5, 16.5], -8),
  ),
  'germinating-seed': P(6, ['grow'], pop([2, 3, 4], [12, 11], 0.15)),
}
