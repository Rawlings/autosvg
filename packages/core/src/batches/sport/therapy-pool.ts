// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'therapy-pool': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'therapy-pool': () => [
    path('M2.5 12H5.5V19C5.5 20.4 6.6 21.5 8 21.5H16C17.4 21.5 18.5 20.4 18.5 19V12H21.5'),
    path('M5.5 15.5C7.5 14 9.5 17 12 15.5S16.5 14 18.5 15.5'),
    path('M10.5 2.5H13.5V5H16V8H13.5V10.5H10.5V8H8V5H10.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'therapy-pool': P(3, ['flow'], rattle(1, [12, 15.15], 0.8)),
}
