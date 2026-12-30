// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sake-set': 'drinks',
  'matcha-bowl': 'drinks',
  'ramune-bottle': 'drinks',
}

export const recipes: Record<string, Recipe> = {
  'sake-set': () => [
    path(
      'M6 3.5L10 3.5L10 7C10 8.5 13 10 13 13L13 19C13 20.2 12.2 21 11 21L5 21C3.8 21 3 20.2 3 19L3 13C3 10 6 8.5 6 7Z',
    ),
    path('M3 14.5L13 14.5'),
    path('M15 15L21 15L20.2 20C20.1 20.6 19.7 21 19.1 21L16.9 21C16.3 21 15.9 20.6 15.8 20Z'),
  ],
  'matcha-bowl': () => [
    path('M3.5 4.5L20.5 4.5L19.7 12.5C19.4 15.5 17.2 17 14.7 17.3L9.3 17.3C6.8 17 4.6 15.5 4.3 12.5Z'),
    path('M9.3 17.3L9.3 19.3L14.7 19.3L14.7 17.3'),
    path('M8 13.5C7.5 10 10.5 7.5 16 8C16.3 12.5 12 15 8 13.5Z'),
    path('M8 13.5C9.5 11.5 11 10.5 13 10'),
  ],
  'ramune-bottle': (p) => [
    path(
      'M9 2.5L15 2.5L15 5L14.5 5C14 6 15.5 6.5 15.5 8S14 10 14 10.8C14 12 17 13 17 15.5L17 19.5C17 20.6 16.1 21.5 15 21.5L9 21.5C7.9 21.5 7 20.6 7 19.5L7 15.5C7 13 10 12 10 10.8C10 10 8.5 9.5 8.5 8S10 6 9.5 5L9 5Z',
    ),
    round(12, 8, 1, p),
    path('M7 15.5L17 15.5'),
    path('M7 18.5L17 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sake-set': P(3, ['tip'], swing([0, 1], [13, 21], 6)),
  'matcha-bowl': P(4, ['tip'], swing(ALL, [12, 19.3], 5)),
  'ramune-bottle': P(4, ['rattle'], swing(ALL, [12, 21.5], 6)),
}
