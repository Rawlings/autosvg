// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  tandoor: 'tools',
}

export const recipes: Record<string, Recipe> = {
  tandoor: () => [
    path('M5 21.5C3.5 15.5 5 10.5 8 7.5L16 7.5C19 10.5 20.5 15.5 19 21.5Z'),
    path('M8 7.5C8 5 16 5 16 7.5S8 10 8 7.5Z'),
    path(
      'M12.5 11.5C12.5 13.5 15.5 14.5 15.5 17.3A3.3 3.3 0 0 1 8.9 17.3C8.9 15.8 9.5 14.8 10.5 14C10.5 15.3 11 16 12 16C12.7 14.5 11.5 13.5 12.5 11.5Z',
    ),
    path('M10.06 5.84L8 2.5'),
    path('M13.94 5.84L16 2.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  tandoor: P(5, ['flicker'], flicker(2, [12.2, 20.6])),
}
