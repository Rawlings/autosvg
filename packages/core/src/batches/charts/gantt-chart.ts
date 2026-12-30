// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, stagger } from '../../poses/dsl.ts'
import { pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'gantt-chart': 'charts',
}

export const recipes: Record<string, Recipe> = {
  'gantt-chart': (p) => [
    pline(
      [
        [3, 3],
        [3, 21],
        [21, 21],
      ],
      [0, 1, 0],
      p,
    ),
    rect(6, 4.5, 8, 3, R(1, p, 1.5)),
    rect(10, 10, 8, 3, R(1, p, 1.5)),
    rect(13, 15.5, 8, 3, R(1, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'gantt-chart': P(4, ['stagger'], ...stagger([1, 2, 3], { x: 1, y: 0 })),
}
