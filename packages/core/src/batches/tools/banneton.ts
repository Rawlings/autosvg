// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  banneton: 'tools',
  'offset-spatula': 'tools',
}

export const recipes: Record<string, Recipe> = {
  banneton: () => [
    path('M3 11L21 11C21 16.5 18 20 12 20S3 16.5 3 11Z'),
    path('M5.5 11C5.5 7 8.5 4 12 4S18.5 7 18.5 11'),
    path('M3.89 15.5C8 17 16 17 20.11 15.5'),
    path('M9.5 6.5L14.5 9'),
  ],
  'offset-spatula': (p) => [
    rect(2.5, 6.5, 8, 4, R(2, p, 2)),
    path('M10.5 8.5L12 8.5L15 15.5L19 15.5C22 15.5 22 18.5 19 18.5L13.5 18.5C12.7 18.5 12.2 18.2 12 17.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  banneton: P(4, ['press'], press(ALL, [12, 20], 1)),
  'offset-spatula': P(2, ['swing'], swing(ALL, [2.5, 12.5], 6)),
}
