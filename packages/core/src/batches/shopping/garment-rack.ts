// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, ramp, swing, withStates } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'garment-rack': 'shopping',
  'shoe-box': 'shopping',
  'fitting-room': 'shopping',
  'shop-mannequin-head': 'shopping',
  'folded-shirt': 'shopping',
  'shirt-stack': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'garment-rack': () => [
    path('M2.5 4L21.5 4'),
    path('M4 4L4 20.5'),
    path('M20 4L20 20.5'),
    path('M9 4V8L6.5 10V16.5H11.5V10L9 8'),
    path('M15 4V8L12.5 10V16.5H17.5V10L15 8'),
  ],
  'shoe-box': (p) => [
    rect(2.5, 5.5, 19, 4, R(1.5, p, 2)),
    poly(
      [
        [4, 9.5],
        [20, 9.5],
        [20, 18.5],
        [4, 18.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 16L8 12.5L10 12.5C11 14 13 14 14.5 14.2C16 14.4 16.5 15 16.5 16Z'),
  ],
  'fitting-room': (p) => [
    path('M3.5 3.5L20.5 3.5'),
    path('M3.5 3.5V20.5C5.5 20.5 6.5 19 6.5 16C6.5 12 8 8 8 3.5'),
    path('M20.5 3.5V20.5C18.5 20.5 17.5 19 17.5 16C17.5 12 16 8 16 3.5'),
    path('M12 10.16L12 9C13.5 9 13.5 6.5 12 6.5C11 6.5 10.5 7 10.5 7.8'),
    poly(
      [
        [12, 10],
        [15.5, 13],
        [8.5, 13],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'shop-mannequin-head': (p) => [
    path(
      'M12 2.5C8.5 2.5 6.5 5 6.5 8.5C6.5 12.5 9.5 15.5 12 15.5C14.5 15.5 17.5 12.5 17.5 8.5C17.5 5 15.5 2.5 12 2.5z',
    ),
    path('M10 15L10 19'),
    path('M14 15L14 19'),
    rect(6, 19, 12, 2.5, R(1, p, 1.25)),
    path('M12 2.5L12 15.5'),
  ],
  'folded-shirt': (p) => [
    rect(4.5, 3.5, 15, 17.5, R(2, p, 7.5)),
    path('M9 3.5L8.5 7L12 6L15.5 7L15 3.5'),
    path('M12 6L12 16.5'),
    path('M4.5 16.5L19.5 16.5'),
  ],
  'shirt-stack': (p) => [
    rect(4, 16, 16, 4.5, R(1.5, p, 2.25)),
    rect(4, 11.5, 16, 4.5, R(1.5, p, 2.25)),
    rect(4, 3.5, 16, 8, R(1.5, p, 4)),
    path('M8.5 3.5L9.5 7.5L12 5.5L14.5 7.5L15.5 3.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'garment-rack': P(5, ['swing'], swing(3, [9, 4], 7), swing(4, [15, 4], 7)),
  'shoe-box': withStates(P(3, ['lift', 'open'], lift(0, [12, 7.5], 1.5), on(0, [2.5, 9.5], ramp(2, { r: -10 }))), [
    'open',
  ]),
  'fitting-room': P(5, ['swing'], swing(1, [5.75, 3.5], 4), swing(2, [18.25, 3.5], -4)),
  'shop-mannequin-head': P(5, ['swing'], swing(ALL, [12, 21.5], 3)),
  'folded-shirt': P(4, ['press'], press(ALL, [12, 21], 0.8)),
  'shirt-stack': P(4, ['press'], press([2, 3], [12, 11.5], 0.8)),
}
