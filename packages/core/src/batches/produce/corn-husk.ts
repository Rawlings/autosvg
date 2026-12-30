// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'corn-husk': 'produce',
}

export const recipes: Record<string, Recipe> = {
  'corn-husk': () => [
    path('M12 19.5C9 15.5 8.5 8.5 12 2.5C15.5 8.5 15 15.5 12 19.5Z'),
    path('M12 19.5C7 19 3 15 2.5 8C7.5 9 11 12.5 12 19.5Z'),
    path('M12 19.5C17 19 21 15 21.5 8C16.5 9 13 12.5 12 19.5Z'),
    path('M12 19.5L12 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'corn-husk': P(4, ['swing'], swing(1, [12, 19.5], 6), swing(2, [12, 19.5], -6)),
}
