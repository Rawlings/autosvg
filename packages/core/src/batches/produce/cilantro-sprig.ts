// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cilantro-sprig': 'produce',
}

export const recipes: Record<string, Recipe> = {
  'cilantro-sprig': () => [
    path('M12 21.5L12 9'),
    path(
      'M12 9C9.5 9 7.5 7.5 8 5.5C8.5 4.5 9.5 4.5 10 5C10 1.5 14 1.5 14 5C14.5 4.5 15.5 4.5 16 5.5C16.5 7.5 14.5 9 12 9Z',
    ),
    path(
      'M12 17C11 18.5 8.5 19 7 17.5C6.5 16.7 7 16 7.5 15.7C4 15.5 3.5 12 6.5 11.5C6.2 10.5 7 9.5 8 10C10.5 11 12 14 12 17Z',
    ),
    path(
      'M12 16C13 17.5 15.5 18 17 16.5C17.5 15.7 17 15 16.5 14.7C20 14.5 20.5 11 17.5 10.5C17.8 9.5 17 8.5 16 9C13.5 10 12 13 12 16Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cilantro-sprig': P(4, ['sway'], swing(ALL, [12, 21.5], 5)),
}
