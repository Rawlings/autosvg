// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  jalapeno: 'produce',
  habanero: 'produce',
  lime: 'produce',
  agave: 'produce',
  chayote: 'produce',
}

export const recipes: Record<string, Recipe> = {
  jalapeno: () => [
    path('M14 6.5C17 6.5 19 8.5 18.5 11.5C17.5 17 11 21.5 6.5 21C4 20.7 4 18 6.5 16.5C10 14.5 10 7 14 6.5Z'),
    path('M11.58 8.06C13 5.5 17.5 6 18.31 9.07'),
    path('M15.45 6.48C15.5 4.2 16.5 3.2 18.5 2.7'),
    path('M15 11C14 14 12 16.5 9 18'),
  ],
  habanero: () => [
    path(
      'M12 8C7 5.5 3.5 9 4.5 13C5.3 16 7.5 16 8.5 18C9.3 20 10 21.5 12 21.5S14.7 20 15.5 18S18.7 16 19.5 13C20.5 9 17 5.5 12 8Z',
    ),
    path('M8.46 7.17C9.96 9.67 14.04 9.67 15.54 7.17'),
    path('M12 8C12 5 13 3.5 16 2.5'),
    path('M9 12C9 14.5 10.5 15 10.5 17.5'),
  ],
  lime: (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 6.5, p),
    path('M12 5.5L12 18.5'),
    path('M6.37 8.75L17.63 15.25'),
    path('M6.37 15.25L17.63 8.75'),
  ],
  agave: () => [
    path('M12 21C9 15 10 8 12 2.5C14 8 15 15 12 21Z'),
    path('M12 21C7.5 18 5 12 5 6C9 9 12 14 12 21Z'),
    path('M12 21C16.5 18 19 12 19 6C15 9 12 14 12 21Z'),
    path('M12 21C8 21 4.5 18.5 2.5 14C6.5 13.5 10.5 16 12 21Z'),
    path('M12 21C16 21 19.5 18.5 21.5 14C17.5 13.5 13.5 16 12 21Z'),
  ],
  chayote: () => [
    path(
      'M12 6.5C15 6.5 15.5 9.5 16.5 11.5S19.5 14.5 19.5 16.5C19.5 20 16.5 21.5 14 21C12.5 20.7 11.5 20.7 10 21C7.5 21.5 4.5 20 4.5 16.5C4.5 14.5 6.5 13.5 7.5 11.5S9 6.5 12 6.5Z',
    ),
    path('M12 6.5C10.5 11 9 15 10.52 20.91'),
    path('M12 6.5C14 11 15.5 15 13.48 20.91'),
    path('M12 6.5L12 3.5'),
    path('M12 3.5C14 2 17 2 18.5 3.5C17 5.5 14 5.5 12 3.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  jalapeno: P(4, ['sway'], swing(ALL, [18, 3], 6)),
  habanero: P(4, ['sway'], swing(ALL, [16, 2.5], 6)),
  lime: P(5, ['spin'], swing(ALL, [12, 12], 20)),
  agave: P(5, ['sway'], swing([1, 2, 3, 4], [12, 21], 4)),
  chayote: P(5, ['bounce'], lift(ALL, [12, 11.73], 0.8)),
}
