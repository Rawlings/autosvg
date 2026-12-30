// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bok-choy': 'produce',
  'napa-cabbage': 'produce',
}

export const recipes: Record<string, Recipe> = {
  'bok-choy': () => [
    path('M10 21.5C7 20.5 6.5 17.5 7.5 14.5C4.5 14 2.5 11.5 3.5 8C5 5 8.5 5 10 8'),
    path('M14 21.5C17 20.5 17.5 17.5 16.5 14.5C19.5 14 21.5 11.5 20.5 8C19 5 15.5 5 14 8'),
    path('M8.5 9C8 5 9.5 2.5 12 2.5S16 5 15.5 9'),
    path('M10 21.5L14 21.5'),
    path('M10.5 21.5C11 15 9.5 11 8.5 9'),
    path('M13.5 21.5C13 15 14.5 11 15.5 9'),
  ],
  'napa-cabbage': () => [
    path('M7.46 10.14C7.5 5 9.5 2.5 12 2.5S16.5 5 16.54 10.14'),
    path('M8.5 21.5C5 20 3 15 3.5 8Q6 7.8 6.5 10Q9 10 9 13C10.5 15.5 10.5 18.5 10.5 21.5Z'),
    path('M15.5 21.5C19 20 21 15 20.5 8Q18 7.8 17.5 10Q15 10 15 13C13.5 15.5 13.5 18.5 13.5 21.5Z'),
    path('M10.5 21.5L13.5 21.5'),
    path('M12 6.5L12 16'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bok-choy': P(6, ['sway'], swing([0, 1, 2, 4, 5], [12, 21.5], 5)),
  'napa-cabbage': P(5, ['sway'], swing(1, [10, 21.5], -5), swing(2, [14, 21.5], 5)),
}
