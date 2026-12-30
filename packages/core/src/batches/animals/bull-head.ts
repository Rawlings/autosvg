// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bull-head': 'animals',
  'sheep-head': 'animals',
}

export const recipes: Record<string, Recipe> = {
  'bull-head': (p) => [
    path(
      'M8.5 8L15.5 8C17.5 10 17 13 15.5 15.5L14.5 19C14 20.5 13 21.5 12 21.5S10 20.5 9.5 19L8.5 15.5C7 13 6.5 10 8.5 8Z',
    ),
    path('M8.5 8C5 8.5 3 6.5 3.5 3M15.5 8C19 8.5 21 6.5 20.5 3'),
    path(
      'M7.19 10.98C5.5 10.5 3.5 11.5 3 13.5C5 14 6.5 13.5 7.37 12.8M16.5 11C18.5 10.5 20.5 11.5 21 13.5C19 14 17.5 13.5 16.63 12.8',
    ),
    dot(10, 11.5),
    dot(14, 11.5),
    round(12, 17, 2, p),
  ],
  'sheep-head': () => [
    path('M8 9.5C6 9.5 5.5 7 7.5 6C7 3.5 10 2.5 11.5 4C13 2.5 17 3.5 16.5 6C18.5 7 18 9.5 16 9.5Z'),
    path('M8 9.5C7.5 14 8.5 20.5 12 20.5S16.5 14 16 9.5'),
    path('M8 10C4.5 9.5 2.5 11.5 3 13.5C5 14 7 13.5 7.89 12.5'),
    path('M16 10C19.5 9.5 21.5 11.5 21 13.5C19 14 17 13.5 16.11 12.5'),
    dot(10.5, 13),
    dot(13.5, 13),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bull-head': P(6, ['swing'], swing(ALL, [12, 12.25], 8)),
  'sheep-head': P(6, ['swing'], swing(ALL, [12, 11.9], 8)),
}
