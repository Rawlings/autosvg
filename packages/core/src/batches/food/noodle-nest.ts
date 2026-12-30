// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'noodle-nest': 'food',
}

export const recipes: Record<string, Recipe> = {
  'noodle-nest': () => [
    path('M3 13C3 8.5 7 5.5 12 5.5S21 8.5 21 13S17 19 12 19S3 17.5 3 13Z'),
    path('M6.5 13C6.5 10 10 9 12 10.5S13 15 10 14.5S7 10.5 11 9S16.5 8.5 17.5 11'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'noodle-nest': P(2, ['swing'], swing(ALL, [12, 12.25], 7)),
}
