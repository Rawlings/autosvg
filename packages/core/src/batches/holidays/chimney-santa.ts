// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pulse, swing, wave } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'chimney-santa': 'holidays',
  'dragon-dance': 'holidays',
  'may-basket': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'chimney-santa': (p) => [
    rect(4.5, 13, 15, 3, R(1, p, 1.5)),
    pline(
      [
        [6, 16],
        [6, 21],
        [18, 21],
        [18, 16],
      ],
      [0, 1, 1, 0],
      p,
    ),
    poly(
      [
        [11, 13],
        [11, 3],
        [4.5, 3],
        [4.5, 7],
        [7.5, 7.5],
        [7.5, 13],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [13, 13],
        [13, 3],
        [19.5, 3],
        [19.5, 7],
        [16.5, 7.5],
        [16.5, 13],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'dragon-dance': () => [
    path('M3 12.5C5 9 7 9 9 12.5S12.5 15 14.5 11.5'),
    path('M21 4L17.5 7L21.5 8.5C20.5 12 17 13.5 14.5 11.5C12 9.5 14 4 21 4Z'),
    path('M6 12L6 21'),
    path('M16 12.28L16 21'),
  ],
  'may-basket': () => [
    path('M4 13.5L20 13.5L16.5 21L7.5 21Z'),
    path('M4 13.5C4 0 20 0 20 13.5'),
    path('M7.5 7.5L9.25 9L11 7.5L11 10C11 12.5 7.5 12.5 7.5 10Z'),
    path('M13 7.5L14.75 9L16.5 7.5L16.5 10C16.5 12.5 13 12.5 13 10Z'),
    path('M9.25 11.88L9.5 13.5'),
    path('M14.75 11.88L14.5 13.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'chimney-santa': P(4, ['kick'], swing(2, [9.5, 13], -8), swing(3, [14.5, 13], 8)),
  'dragon-dance': P(
    4,
    ['weave'],
    on(0, [8.75, 12.28], wave(1, { n: 2, y: 0.8 })),
    on(1, [17.48, 8.2], pulse(1, { t: 0, w: 0.6, y: -0.8 })),
    on([2, 3], [11, 16.5], pulse(1, { t: 0.3, w: 0.6, y: -0.8 })),
  ),
  'may-basket': P(6, ['swing'], swing(ALL, [12, 4], 8)),
}
