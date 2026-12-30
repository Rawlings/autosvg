// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  carafe: 'food',
}

export const recipes: Record<string, Recipe> = {
  carafe: () => [
    path(
      'M9 3L15 3C14 5 13.5 7 14 9C17 11 19 14 19 16.5C19 19.5 17 21 15 21L9 21C7 21 5 19.5 5 16.5C5 14 7 11 10 9C10.5 7 10 5 9 3Z',
    ),
    path('M5.65 14C8 12.5 10 12.5 12 14S16 15.5 18.35 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  carafe: P(2, ['swing'], swing(ALL, [12, 21], 8)),
}
