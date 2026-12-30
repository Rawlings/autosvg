// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lab-glove': 'safety',
  'spill-kit': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'lab-glove': () => [
    path(
      'M8.5 17C8.5 14.8 6.5 13.5 5 11C4 9 6 8.5 7.5 10L9 11.5L9 5.5C9 3.5 11.5 3.5 11.5 5.5L11.5 10.5L11.5 4C11.5 2 14 2 14 4L14 10.5L14 5C14 3 16.5 3 16.5 5L16.5 11L16.5 7C16.5 5 19 5 19 7L19 13.5C19 15 18.5 16 17.5 17L17.5 21.5L8.5 21.5Z',
    ),
    path('M8.5 18C10 19.5 11.5 17 13 18.5S16 17 17.5 18.5'),
  ],
  'spill-kit': (p) => [
    rect(3, 8, 18, 13, R(2.5, p, 6.5)),
    path('M8.5 8L8.5 5A1.5 1.5 0 0 1 10 3.5L14 3.5A1.5 1.5 0 0 1 15.5 5L15.5 8'),
    path('M12 11C13.5 12.8 14.8 14.5 14.8 15.8A2.8 2.8 0 0 1 9.2 15.8C9.2 14.5 10.5 12.8 12 11Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lab-glove': P(2, ['wear'], swing(ALL, [11.87, 21.5], 8)),
  'spill-kit': P(3, ['open'], lift(1, [12, 5.75], 1), pop(2, [12, 18.6], 0.1)),
}
