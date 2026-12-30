// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'snail-tongs': 'tools',
  'raclette-grill': 'tools',
  'duck-press': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'snail-tongs': () => [
    path('M11 13.5C3 12 3.5 3 10.5 2.5'),
    path('M13 13.5C21 12 20.5 3 13.5 2.5'),
    path(
      'M12 10.5C9.5 10.5 8.2 9 8.2 7.2S9.7 4 11.7 4S15 5.4 15 7S13.9 9.3 12.6 9.3S10.7 8.4 10.7 7.5S11.3 6.1 12.1 6.1',
    ),
    path('M11 13.5L8 21.5'),
    path('M13 13.5L16 21.5'),
  ],
  'raclette-grill': (p) => [
    rect(2.5, 9, 19, 3, R(1.5, p, 1.5)),
    path('M6 9C6 5 11 5 11 9M13.5 7L18.5 4.5'),
    path('M4.5 12L4.5 20.5'),
    path('M19.5 12L19.5 20.5'),
    path('M7 15.5L12.5 15.5L11.7 19L7.8 19Z'),
    path('M12.5 15.5L16.5 15.5'),
  ],
  'duck-press': (p) => [
    path('M11.5 2.75L11.5 10.5'),
    path('M6.5 5C6.5 2 16.5 2 16.5 5'),
    rect(6, 10.5, 11, 8, R(2, p, 4)),
    path('M6 13.5L17 13.5'),
    path('M4 21L19 21'),
    path('M17 16.5C19 16.5 20 17 20.5 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'snail-tongs': P(5, ['press'], swing([0, 3], [12, 13.5], 5), swing([1, 4], [12, 13.5], -5)),
  'raclette-grill': P(6, ['swing'], lift([4, 5], [11.75, 17.25], 1)),
  'duck-press': P(6, ['press'], press([0, 1], [11.5, 2.75], 1)),
}
