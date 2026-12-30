// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'flammable-placard': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'flammable-placard': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 12],
        [12, 21.5],
        [2.5, 12],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path(
      'M12.5 7C12.8 9.5 15.5 10.8 15.5 14A3.5 3.5 0 0 1 8.5 14C8.5 12.2 9.3 11.2 10.2 10.4C10.2 11.4 10.7 12.1 11.5 12.3C11 10.5 11.5 8.5 12.5 7Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'flammable-placard': P(2, ['flicker'], flicker(1, [12, 17.5])),
}
