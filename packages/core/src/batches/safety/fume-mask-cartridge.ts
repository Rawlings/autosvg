// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fume-mask-cartridge': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'fume-mask-cartridge': (p) => [
    rect(3, 7, 18, 10, R(3, p, 5)),
    rect(7.5, 17, 9, 4, R(1, p, 2)),
    pline(
      [
        [7, 7],
        [7, 4],
        [17, 4],
        [17, 7],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8 10L8 14'),
    path('M12 10L12 14'),
    path('M16 10L16 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fume-mask-cartridge': P(6, ['press'], press(ALL, [12, 12.5], 1)),
}
