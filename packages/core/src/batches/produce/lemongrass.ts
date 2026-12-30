// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  lemongrass: 'produce',
}

export const recipes: Record<string, Recipe> = {
  lemongrass: () => [
    path('M3.5 20.5C2 19 3.5 17.5 5 16L12.5 8.5L15.5 11.5L8 19C6.5 20.5 5 22 3.5 20.5Z'),
    path('M12.5 8.5C12.5 6.5 13 4.5 14.5 3'),
    path('M14 10C15.5 7.5 17.5 5.5 20.5 4'),
    path('M15.5 11.5C17 10.5 19 10 21.5 11'),
    path('M6 15L9 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  lemongrass: P(5, ['sway'], swing([1, 2, 3], [14, 10], 5)),
}
