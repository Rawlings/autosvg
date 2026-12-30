// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'flower-frog': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'flower-frog': () => [
    path('M3 17.5C3 15 7 13.5 12 13.5S21 15 21 17.5S17 21.5 12 21.5S3 20 3 17.5Z'),
    path('M6.5 14.2L6.5 10'),
    path('M9 13.7L9 9.5'),
    path('M17.5 14.2L17.5 10'),
    path('M13 17L13 8.5'),
    path('M9.5 3.5L11.3 4.7L13 2.5L14.7 4.7L16.5 3.5C17 6.5 15.5 8.5 13 8.5S9 6.5 9.5 3.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'flower-frog': P(6, ['swing'], swing([4, 5], [13, 17], 6)),
}
