// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'vga-connector': 'connectivity',
  'serial-port': 'connectivity',
  'lightning-connector': 'connectivity',
  'card-edge-connector': 'connectivity',
  'jst-connector': 'connectivity',
}

export const recipes: Record<string, Recipe> = {
  'vga-connector': (p) => [
    poly(
      [
        [7, 8],
        [8, 3.5],
        [16, 3.5],
        [17, 8],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(6, 8, 12, 8, R(2, p, 4)),
    path('M6 11.5L3 11.5M18 11.5L21 11.5'),
    path('M3 9.5L3 13.5M21 9.5L21 13.5'),
    path('M12 16L12 21.5'),
  ],
  'serial-port': (p) => [
    poly(
      [
        [6, 7],
        [18, 7],
        [16.5, 17],
        [7.5, 17],
      ],
      [2, 2, 2, 2],
      p,
    ),
    round(3.5, 12, 1, p),
    round(20.5, 12, 1, p),
    dot(9, 10.5),
    dot(12, 10.5),
    dot(15, 10.5),
    dot(10.5, 13.5),
    dot(13.5, 13.5),
  ],
  'lightning-connector': (p) => [
    rect(9.5, 2.5, 5, 8, R(2.5, p, 2.5)),
    rect(7, 10.5, 10, 8.5, R(2, p, 4.25)),
    path('M12.5 12.5L10.75 15L13.25 15L11.5 17.5'),
    path('M12 19L12 21.5'),
  ],
  'card-edge-connector': (p) => [
    poly(
      [
        [3, 4],
        [21, 4],
        [21, 13.5],
        [19, 13.5],
        [19, 20],
        [5, 20],
        [5, 13.5],
        [3, 13.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M8.5 20L8.5 16'),
    path('M12 20L12 16'),
    path('M15.5 20L15.5 16'),
  ],
  'jst-connector': (p) => [
    path('M9 6V3h6v3'),
    rect(5, 6, 14, 8.5, R(1.5, p, 4.25)),
    path('M9 8.5L9 12M12 8.5L12 12M15 8.5L15 12'),
    path('M9 14.5L9 21.5M12 14.5L12 21.5M15 14.5L15 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'vga-connector': P(5, ['plug'], lift(ALL, [12, 12.5], 1.2)),
  'serial-port': P(8, ['connect'], press([3, 4, 5, 6, 7], [12, 12], 1)),
  'lightning-connector': P(4, ['plug'], lift(ALL, [12, 12], 1.2)),
  'card-edge-connector': P(4, ['seat'], press(ALL, [12, 12], 1.2)),
  'jst-connector': P(4, ['plug'], lift(ALL, [12, 12.25], 1.2)),
}
