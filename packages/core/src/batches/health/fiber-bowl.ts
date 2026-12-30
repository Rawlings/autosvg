// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fiber-bowl': 'health',
}

export const recipes: Record<string, Recipe> = {
  'fiber-bowl': () => [
    path('M3 12.5L21 12.5C21 17.5 17 21 12 21C7 21 3 17.5 3 12.5Z'),
    path('M12 12.5L12 3'),
    path('M12 6C10 6 9 5 9 3.5C11 3.5 12 4.5 12 6C12 4.5 13 3.5 15 3.5C15 5 14 6 12 6Z'),
    path('M12 10C10 10 9 9 9 7.5C11 7.5 12 8.5 12 10C12 8.5 13 7.5 15 7.5C15 9 14 10 12 10Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fiber-bowl': P(4, ['swing'], swing([1, 2, 3], [12, 12.5], 6)),
}
