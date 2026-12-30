// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, stagger } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'table-grill': 'tools',
  'stone-bowl': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'table-grill': () => [
    path('M2.5 10L21.5 10C21.5 13 17 15 12 15S2.5 13 2.5 10Z'),
    path('M6 14L4 21.5'),
    path('M18 14L20 21.5'),
    path('M7 10c0-3 10-3 10 0'),
    path('M9 3L9 5'),
    path('M12 2.5L12 5'),
    path('M15 3L15 5'),
  ],
  'stone-bowl': (p) => [
    rect(3, 9, 18, 3.5, R(1.5, p, 1.75)),
    path('M4.5 12.5C4.5 17 7.5 19 12 19S19.5 17 19.5 12.5'),
    rect(4, 19, 16, 2.5, R(1, p, 1.25)),
    path('M9 6.5C7.8 5.3 10.2 4 9 2.5'),
    path('M15 6.5C13.8 5.3 16.2 4 15 2.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'table-grill': P(7, ['boil'], ...stagger([4, 5, 6], { x: 0, y: -1.2 })),
  'stone-bowl': P(5, ['boil'], ...stagger([3, 4], { x: 0, y: -1.2 })),
}
