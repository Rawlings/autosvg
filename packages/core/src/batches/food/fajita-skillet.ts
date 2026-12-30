// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fajita-skillet': 'food',
  'salsa-jar': 'food',
}

export const recipes: Record<string, Recipe> = {
  'fajita-skillet': () => [
    path('M2.5 14.5L18 14.5C17.5 18 14.5 20 10.3 20S3 18 2.5 14.5Z'),
    path('M18 14.5L21.5 13'),
    path('M5 14.5C6 11.5 8.5 10 11 10.5'),
    path('M9 14.5C10.5 12 13 11.5 15.5 12.5'),
    path('M8 7.5C7 6 9 5.5 8 4'),
    path('M13 7.5C12 6 14 5.5 13 4'),
  ],
  'salsa-jar': (p) => [
    rect(6.5, 2.5, 11, 3.5, R(1, p, 1.75)),
    rect(5, 6, 14, 15.5, R(3.5, p, 7)),
    path('M5 10.5L19 10.5'),
    path('M5 17L19 17'),
    round(12, 14, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fajita-skillet': P(6, ['boil'], rattle([4, 5], [10.5, 7.5], 0.8)),
  'salsa-jar': P(5, ['bounce'], lift(0, [12, 4.25], 1.5)),
}
