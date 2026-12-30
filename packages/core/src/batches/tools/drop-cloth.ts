// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, press, pulse } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'drop-cloth': 'tools',
  'carpet-stretcher': 'tools',
  'knee-kicker': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'drop-cloth': () => [
    path(
      'M3 19.5V12c0-1.5 1-2.5 2.5-2.5H7V7c0-2 2-2.5 5-2.5s5 .5 5 2.5v2.5h1.5C20 9.5 21 10.5 21 12v7.5q-2.25-1.8-4.5 0t-4.5 0t-4.5 0t-4.5 0z',
    ),
    path('M7 9.5L7 14.5'),
    path('M17 9.5L17 14.5'),
  ],
  'carpet-stretcher': (p) => [
    rect(2.5, 11, 3, 8, R(1.5, p, 1.5)),
    path('M5.5 15L14 15'),
    rect(14, 13, 7.5, 4, R(1.5, p, 2)),
    path('M16 17L16 19.5'),
    path('M19 17L19 19.5'),
    path('M16.5 13L10 5.5'),
  ],
  'knee-kicker': (p) => [
    rect(2.5, 6, 5, 11, R(2.5, p, 2.5)),
    path('M7.5 11.5L15 13.5'),
    rect(15, 11, 6.5, 5.5, R(1.5, p, 2.75)),
    path('M16.5 16.5L16.5 19'),
    path('M20 16.5L20 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'drop-cloth': P(
    3,
    ['swing'],
    on(0, [12, 4.5], pulse(1, { t: 0, w: 0.7, r: 4 })),
    on([1, 2], [12, 9.5], pulse(1, { t: 0.3, w: 0.7, r: 7 })),
  ),
  'carpet-stretcher': P(6, ['press'], press([2, 3, 4], [17.75, 16.25], 1)),
  'knee-kicker': P(5, ['press'], press(ALL, [2.5, 12.5], 1)),
}
