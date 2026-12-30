// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'usb-hub': 'computing',
  'memory-module': 'computing',
  'expansion-card': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'usb-hub': (p) => [
    rect(2.5, 12, 19, 8.5, R(2.5, p, 4.25)),
    path('M12 12L12 8C12 5.5 14 4 18 3.5'),
    rect(5.5, 15, 3, 2.5, R(0.5, p, 1.25)),
    rect(10.5, 15, 3, 2.5, R(0.5, p, 1.25)),
    rect(15.5, 15, 3, 2.5, R(0.5, p, 1.25)),
  ],
  'memory-module': (p) => [
    poly(
      [
        [2.5, 6.5],
        [21.5, 6.5],
        [21.5, 17.5],
        [11.5, 17.5],
        [11.5, 16],
        [9, 16],
        [9, 17.5],
        [2.5, 17.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(5, 9.5, 3, 4, R(0.5, p, 1.5)),
    rect(10.5, 9.5, 3, 4, R(0.5, p, 1.5)),
    rect(16, 9.5, 3, 4, R(0.5, p, 1.5)),
  ],
  'expansion-card': (p) => [
    path('M2.5 3L5 3L5 21.5'),
    rect(5, 5.5, 16.5, 11, R(1.5, p, 5.5)),
    poly(
      [
        [8, 16.5],
        [18, 16.5],
        [18, 19.5],
        [8, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(12.5, 8.5, 5, 5, R(1, p, 2.5)),
    round(9, 11, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'usb-hub': P(5, ['flicker'], flicker([2, 3, 4], [12, 16.25])),
  'memory-module': P(4, ['press'], press(ALL, [12, 12], 1)),
  'expansion-card': P(5, ['slide'], press(ALL, [12, 12.25], 1.2)),
}
