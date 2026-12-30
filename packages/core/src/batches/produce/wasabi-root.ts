// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'wasabi-root': 'produce',
  shiitake: 'produce',
}

export const recipes: Record<string, Recipe> = {
  'wasabi-root': () => [
    path(
      'M8.5 11Q10 9.5 12 9.5T15.5 11Q17 12.5 15.8 14Q16.7 15.7 15 16.8Q15 18.8 13.5 19.2Q13.2 21 12 21.5Q10.8 21 10.5 19.2Q9 18.8 9 16.8Q7.3 15.7 8.2 14Q7 12.5 8.5 11Z',
    ),
    path('M10.5 9.7C10.5 8.5 9 7.5 7.5 7.5M13.5 9.7C13.5 8.2 15 7.5 16.5 7.5'),
    path('M7.5 7.5C5.2 9.3 2 7.6 2.5 4.5C2.7 2.3 5 2 5.5 3.5C7 2.2 9.5 3.2 7.5 7.5Z'),
    path('M16.5 7.5C18.8 9.3 22 7.6 21.5 4.5C21.3 2.3 19 2 18.5 3.5C17 2.2 14.5 3.2 16.5 7.5Z'),
    path('M9.2 13.5L11 14M14 16.2L12.2 16.7'),
  ],
  shiitake: () => [
    path('M3 12.5C3 7.5 7 4 12 4S21 7.5 21 12.5C21 14 19.5 14.5 18 14C14 13 10 13 6 14C4.5 14.5 3 14 3 12.5Z'),
    path('M9.43 13.39L9 19C9 20.3 10.2 21 12 21S15 20.3 15 19L14.57 13.39'),
    path('M9.5 7L14.5 11'),
    path('M14.5 7L9.5 11'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'wasabi-root': P(5, ['rattle'], swing([1, 2, 3], [12, 10], 6)),
  shiitake: P(4, ['bounce'], pop(ALL, [12, 21], 0.1)),
}
