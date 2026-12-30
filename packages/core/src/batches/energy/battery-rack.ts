// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'battery-rack': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'battery-rack': () => [
    path('M3 2.5L3 21.5'),
    path('M21 2.5L21 21.5'),
    path('M3 11L21 11'),
    path('M3 19.5L21 19.5'),
    path('M6 11L6 7L10.5 7L10.5 11M13.5 11L13.5 7L18 7L18 11M8.25 7L8.25 5M15.75 7L15.75 5'),
    path(
      'M6 19.5L6 15.5L10.5 15.5L10.5 19.5M13.5 19.5L13.5 15.5L18 15.5L18 19.5M8.25 15.5L8.25 13.5M15.75 15.5L15.75 13.5',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'battery-rack': P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
}
