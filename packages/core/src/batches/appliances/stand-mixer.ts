// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'stand-mixer': 'appliances',
  'deck-oven': 'appliances',
  'bread-maker': 'appliances',
  'bread-slicer': 'appliances',
  'proofing-cabinet': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'stand-mixer': (p) => [
    rect(3.5, 3.5, 16, 6, R(3, p, 3)),
    path('M19 8v13h-3.5c0-4 .5-8 1-11.5'),
    path('M8 9.5L8 13'),
    path('M3.5 13h9.5c0 4.5-2 7.5-4.75 7.5S3.5 17.5 3.5 13Z'),
    path('M4 21L19 21'),
  ],
  'deck-oven': (p) => [
    rect(2.5, 4, 19, 14.5, R(2.5, p, 7.25)),
    rect(5.5, 7, 10, 3, R(1, p, 1.5)),
    rect(5.5, 12.5, 10, 3, R(1, p, 1.5)),
    dot(18.5, 8.5),
    dot(18.5, 14),
    path('M5.5 18.5V21M18.5 18.5V21'),
  ],
  'bread-maker': (p) => [
    rect(4, 6.5, 16, 14.5, R(3, p, 7.25)),
    path('M7 6.5c0-5 10-5 10 0'),
    path('M8 15.5V13c-2-.5-1.5-3.5 1-3.5h6c2.5 0 3 3 1 3.5v2.5Z'),
    dot(9, 18.5),
    dot(12, 18.5),
    dot(15, 18.5),
  ],
  'bread-slicer': () => [
    path('M5 20.5L5 15C3 14 3.5 10.5 6.5 10.5L17.5 10.5C20.5 10.5 21 14 19 15L19 20.5Z'),
    path('M8 3.5L8 16.5'),
    path('M12 3.5L12 16.5'),
    path('M16 3.5L16 16.5'),
    path('M5 3.5L19 3.5'),
  ],
  'proofing-cabinet': (p) => [
    rect(4.5, 2.5, 15, 17, R(2, p, 7.5)),
    path('M4.5 9.5L19.5 9.5'),
    path('M4.5 15.5L19.5 15.5'),
    path('M7 9.5c0-3 4-3 4 0M13 9.5c0-3 4-3 4 0'),
    path('M7 15.5c0-3 4-3 4 0M13 15.5c0-3 4-3 4 0'),
    path('M7 19.5v2M17 19.5v2'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'stand-mixer': P(5, ['rattle'], rattle(2, [8, 9.5], 1)),
  'deck-oven': P(6, ['press'], press([1, 2], [10.5, 11.25], 0.9)),
  'bread-maker': P(6, ['lift'], lift(1, [12, 4.63], 1)),
  'bread-slicer': P(5, ['press'], press([1, 2, 3, 4], [12, 10], 1)),
  'proofing-cabinet': P(6, ['pop'], pop(3, [12, 9.5], 0.15), pop(4, [12, 15.5], 0.15)),
}
