// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'wood-biscuit': 'industry',
  'harvester-head': 'industry',
  'slitter-rewinder': 'industry',
  'felling-head': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'wood-biscuit': () => [
    path('M2.5 12C5.5 7.5 8.5 6 12 6S18.5 7.5 21.5 12C18.5 16.5 15.5 18 12 18S5.5 16.5 2.5 12Z'),
    path('M7 14.5L11 9.5'),
    path('M13 14.5L17 9.5'),
  ],
  'harvester-head': (p) => [
    path('M12 4L12 7.5'),
    rect(7, 7.5, 10, 4, R(1, p, 2)),
    path('M8 11.5C4 12.5 2.5 15.5 3.5 18.5C4.3 20.5 6.5 21 8 20'),
    path('M16 11.5C20 12.5 21.5 15.5 20.5 18.5C19.7 20.5 17.5 21 16 20'),
    round(12, 16.5, 3, p),
    round(12, 16.5, 0.5, p),
  ],
  'slitter-rewinder': (p) => [
    round(7.5, 14, 4.5, p),
    round(7.5, 14, 1, p),
    round(18.5, 6.5, 3, p),
    round(18.5, 17.5, 3, p),
    path('M7.5 9.5L18.5 3.5'),
    path('M7.5 18.5L18.5 20.5'),
  ],
  'felling-head': () => [
    path('M10 3.5L10 17'),
    path('M14 3.5L14 17'),
    path('M10 8C6 7 4.5 10 6 12.5'),
    path('M14 8C18 7 19.5 10 18 12.5'),
    path('M3 17L21 17'),
    path('M3 17L4.5 20.5L7.5 17.8L9 21L12 18L15 21L16.5 17.8L19.5 20.5L21 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'wood-biscuit': P(3, ['bounce'], lift(ALL, [12, 18], 1)),
  'harvester-head': P(6, ['grab'], rattle([2, 3], [12, 16], 1)),
  'slitter-rewinder': P(6, ['spin'], rattle(ALL, [12.25, 12], 1)),
  'felling-head': P(6, ['cut'], rattle([4, 5], [12, 19], 1.2)),
}
