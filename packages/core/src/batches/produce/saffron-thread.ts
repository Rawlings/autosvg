// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'saffron-thread': 'produce',
  'padron-pepper': 'produce',
}

export const recipes: Record<string, Recipe> = {
  'saffron-thread': () => [
    path(
      'M5 13.5C5 18.5 8 21.5 12 21.5S19 18.5 19 13.5C17 13.5 15.5 14.5 15 16C14.5 13.5 13.5 12 12 11.5C10.5 12 9.5 13.5 9 16C8.5 14.5 7 13.5 5 13.5Z',
    ),
    path('M10.53 12.48C9.5 8 7.5 5 4.5 4.5'),
    path('M12 11.5C11 8.5 13 6 12 2.5'),
    path('M13.47 12.48C14.5 8 16.5 5 19.5 4.5'),
  ],
  'padron-pepper': () => [
    path(
      'M6 8C7.5 6.5 10.5 6.5 12.5 7.5C15.5 9 14 11 16 13.5C17.5 15.5 19.5 16 19.5 18C19.5 19.5 17.5 21 15 20C10.5 18.5 11 14.5 8 13.5S3.5 10.5 6 8Z',
    ),
    path('M8.99 6.82C9 4.5 7.5 3.5 5.5 3.5'),
    path('M8.5 10.5C10 11.5 10.5 12.5 11.5 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'saffron-thread': P(4, ['swing'], swing([1, 2, 3], [12, 7.49], 6)),
  'padron-pepper': P(3, ['swing'], swing(ALL, [4.74, 3.5], 8)),
}
