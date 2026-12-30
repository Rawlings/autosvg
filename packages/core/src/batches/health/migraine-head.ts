// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'migraine-head': 'health',
  'seizure-helmet': 'health',
}

export const recipes: Record<string, Recipe> = {
  'migraine-head': () => [
    path(
      'M9 21.5L9 17.5L7.5 17.5C6.5 17.5 6 17 6 16L6 13L4 12C4.7 11 6 10.2 6 8.5C6 5 9 2.5 13 2.5S19.5 5 19.5 9C19.5 12 18.5 13.5 17 15L17 21.5',
    ),
    path('M13.5 5.5L10.5 10L14 10L11.5 14.5'),
  ],
  'seizure-helmet': () => [
    path(
      'M4 12C4 6 7.5 2.5 12 2.5S20 6 20 12L20 14C20 15 19.5 15.5 18.5 15.5L17 15.5L17 12C17 11 16 10.5 15 10.5L9 10.5C8 10.5 7 11 7 12L7 15.5L5.5 15.5C4.5 15.5 4 15 4 14Z',
    ),
    path('M7 15.5C7 19 9.5 21.5 12 21.5S17 19 17 15.5'),
    path('M12 2.5L12 10.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'migraine-head': P(2, ['beat'], flicker(1, [12.25, 10])),
  'seizure-helmet': P(3, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
}
