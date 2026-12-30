// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  frappe: 'drinks',
  'takeaway-cup': 'drinks',
  cortado: 'drinks',
  'cold-brew-bottle': 'drinks',
  'nitro-tap': 'drinks',
  'hot-chocolate': 'drinks',
  'coffee-flight': 'drinks',
  'flat-white': 'drinks',
}

export const recipes: Record<string, Recipe> = {
  frappe: (p) => [
    poly(
      [
        [6, 10.5],
        [18, 10.5],
        [16, 21.5],
        [8, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M5 10.5C5 6.5 8 4.5 12 4.5C16 4.5 19 6.5 19 10.5Z'),
    pline(
      [
        [12, 4.5],
        [14, 2.5],
        [17, 2.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M6.8 14.5L17.2 14.5'),
  ],
  'takeaway-cup': (p) => [
    poly(
      [
        [6, 7],
        [18, 7],
        [16.5, 21.5],
        [7.5, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(4.5, 4.5, 15, 2.5, R(1, p, 1.25)),
    pline(
      [
        [7, 4.5],
        [8, 2.5],
        [16, 2.5],
        [17, 4.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M6.5 11L17.5 11'),
    path('M7 16.5L17 16.5'),
  ],
  cortado: (p) => [
    poly(
      [
        [5, 4.5],
        [19, 4.5],
        [17, 17],
        [7, 17],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M5.8 9L18.2 9'),
    path('M3.5 19.5L20.5 19.5'),
    path('M9 12.5L15 12.5'),
  ],
  'cold-brew-bottle': () => [
    path(
      'M10 2.5L14 2.5L14 6C14 8 17 9 17 12L17 19.5C17 20.8 16.2 21.5 15 21.5L9 21.5C7.8 21.5 7 20.8 7 19.5L7 12C7 9 10 8 10 6Z',
    ),
    path('M10 4.5L14 4.5'),
    path('M12 11.5C13.5 13.5 14.5 14.8 14.5 16A2.5 2.5 0 0 1 9.5 16C9.5 14.8 10.5 13.5 12 11.5Z'),
  ],
  'nitro-tap': (p) => [
    poly(
      [
        [8.5, 2.5],
        [12.5, 2.5],
        [11.5, 8],
        [9.5, 8],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M3 11L14 11C16 11 17 12 17 14'),
    path('M10.5 8L10.5 11'),
    path('M3 8.5L3 13.5'),
    poly(
      [
        [13, 16],
        [21, 16],
        [20, 21.5],
        [14, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'hot-chocolate': (p) => [
    path('M4 10.5L17 10.5L17 16C17 19 14.5 21 10.5 21C6.5 21 4 19 4 16Z'),
    path('M17 12C21.5 11.5 21.5 17 16.88 17.09'),
    rect(6, 6, 4.5, 4.5, R(1.5, p, 2.25)),
    rect(11, 7, 4, 3.5, R(1.5, p, 1.75)),
    path('M8 2.5L8 4'),
    path('M13 3L13 5'),
  ],
  'coffee-flight': (p) => [
    rect(2.5, 14, 19, 3.5, R(1.5, p, 1.75)),
    poly(
      [
        [4, 6.5],
        [8, 6.5],
        [7.5, 14],
        [4.5, 14],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    poly(
      [
        [10, 6.5],
        [14, 6.5],
        [13.5, 14],
        [10.5, 14],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    poly(
      [
        [16, 6.5],
        [20, 6.5],
        [19.5, 14],
        [16.5, 14],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M4.2 9L7.8 9'),
    path('M10.3 10.5L13.7 10.5'),
  ],
  'flat-white': (p) => [
    round(10.5, 12, 8, p),
    path('M17.9 9C22.5 8.5 22.5 15.5 17.9 15'),
    path('M10.5 16.5C7 13 8 9 10.5 7C13 9 14 13 10.5 16.5Z'),
    path('M10.5 9.5L10.5 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  frappe: P(4, ['lift'], lift([1, 2], [12, 10.5], 1)),
  'takeaway-cup': P(5, ['lift'], lift([1, 2], [12, 7], 1)),
  cortado: P(4, ['lift'], lift([0, 1, 3], [12, 17], 1)),
  'cold-brew-bottle': P(3, ['swing'], swing(ALL, [12, 21.5], 5)),
  'nitro-tap': P(5, ['swing'], swing(0, [10.5, 8], 20)),
  'hot-chocolate': P(6, ['lift'], lift([2, 3], [10.5, 10.5], 1)),
  'coffee-flight': P(6, ['stagger'], ...stagger([1, 2, 3], { x: 0, y: -1 })),
  'flat-white': P(4, ['swing'], swing([2, 3], [10.5, 12.5], 8)),
}
