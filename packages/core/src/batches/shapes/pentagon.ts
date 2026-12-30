// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  pentagon: 'shapes',
  'octagon-shape': 'shapes',
  parallelogram: 'shapes',
  trapezoid: 'shapes',
}

export const recipes: Record<string, Recipe> = {
  pentagon: (p) => [
    poly(
      [
        [12, 3],
        [21.3, 9.8],
        [17.8, 20.5],
        [6.2, 20.5],
        [2.7, 9.8],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'octagon-shape': (p) => [
    poly(
      [
        [8.2, 3],
        [15.8, 3],
        [21, 8.2],
        [21, 15.8],
        [15.8, 21],
        [8.2, 21],
        [3, 15.8],
        [3, 8.2],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  parallelogram: (p) => [
    poly(
      [
        [7.5, 5.5],
        [21.5, 5.5],
        [16.5, 18.5],
        [2.5, 18.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  trapezoid: (p) => [
    poly(
      [
        [7, 5.5],
        [17, 5.5],
        [21.5, 18.5],
        [2.5, 18.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  pentagon: P(1, ['swing'], swing(ALL, [12, 11.93], 12)),
  'octagon-shape': P(1, ['swing'], swing(ALL, [12, 12], 12)),
  parallelogram: P(1, ['rattle'], rattle(ALL, [12, 12], 1)),
  trapezoid: P(1, ['pop'], pop(ALL, [12, 12], 0.1)),
}
