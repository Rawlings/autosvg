// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, stagger } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sample-vial': 'science',
  'vial-rack': 'science',
}

export const recipes: Record<string, Recipe> = {
  'sample-vial': (p) => [
    rect(7.5, 2.5, 9, 4.5, R(1, p, 2.25)),
    rect(6.5, 7, 11, 14.5, R(3, p, 5.5)),
    path('M6.5 14C8.5 12.8 10 15.2 12 14S15.5 12.8 17.5 14'),
  ],
  'vial-rack': (p) => [
    rect(2.5, 12.5, 19, 5, R(1.5, p, 2.5)),
    path('M4 3.5L7.5 3.5L7.5 6L4 6ZM4 6L4 12.5M7.5 6L7.5 12.5'),
    path('M10.25 3.5L13.75 3.5L13.75 6L10.25 6ZM10.25 6L10.25 12.5M13.75 6L13.75 12.5'),
    path('M16.5 3.5L20 3.5L20 6L16.5 6ZM16.5 6L16.5 12.5M20 6L20 12.5'),
    path('M4.5 17.5L4.5 21.5'),
    path('M19.5 17.5L19.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sample-vial': P(3, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'vial-rack': P(6, ['lift'], ...stagger([1, 2, 3], { x: 0, y: -1 })),
}
