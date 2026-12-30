// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  thermostat: 'weather',
}

export const recipes: Record<string, Recipe> = {
  thermostat: (p) => [
    rect(3.5, 3.5, 17, 17, R(4, p, 8.5)),
    path('M7.5 13L7.5 8A1.5 1.5 0 0 1 10.5 8L10.5 13A2.8 2.8 0 1 1 7.5 13Z'),
    pline(
      [
        [13.5, 10],
        [15.5, 8],
        [17.5, 10],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [13.5, 14],
        [15.5, 16],
        [17.5, 14],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  thermostat: P(4, ['press'], press(2, [15.5, 9.21], -1), press(3, [15.5, 14.79], 1)),
}
