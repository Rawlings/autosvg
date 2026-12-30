// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, stagger, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'baby-bottle': 'baby',
  'bottle-warmer': 'baby',
  'bottle-sterilizer': 'baby',
}

export const recipes: Record<string, Recipe> = {
  'baby-bottle': (p) => [
    path('M9.5 7L9.5 6C9.5 5 10.7 5 10.7 3.8C10.7 2 13.3 2 13.3 3.8C13.3 5 14.5 5 14.5 6L14.5 7'),
    rect(7, 7, 10, 3.5, R(1, p, 1.75)),
    path('M8 10.5L8 19C8 20.5 9 21.5 10.5 21.5L13.5 21.5C15 21.5 16 20.5 16 19L16 10.5'),
    path('M8 14L11 14'),
    path('M8 17.5L11 17.5'),
  ],
  'bottle-warmer': (p) => [
    path('M9.5 7L9.5 6C9.5 5 10.7 5 10.7 3.8C10.7 2 13.3 2 13.3 3.8C13.3 5 14.5 5 14.5 6L14.5 7'),
    rect(8, 7, 8, 3, R(1, p, 1.5)),
    path('M9 10L9 12'),
    path('M15 10L15 12'),
    rect(5, 12, 14, 9.5, R(3, p, 4.75)),
    round(12, 17, 2, p),
    path('M5 9C3.8 7.8 6.2 6.7 5 5.5'),
    path('M19 9C17.8 7.8 20.2 6.7 19 5.5'),
  ],
  'bottle-sterilizer': (p) => [
    path('M4 14.71L4 10C4 1 20 1 20 10L20 14.71'),
    rect(3, 14.5, 18, 6, R(2, p, 3)),
    poly(
      [
        [7, 14.5],
        [7, 11],
        [8, 9.5],
        [8, 8],
        [10, 8],
        [10, 9.5],
        [11, 11],
        [11, 14.5],
      ],
      [0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7],
      p,
    ),
    poly(
      [
        [13, 14.5],
        [13, 11],
        [14, 9.5],
        [14, 8],
        [16, 8],
        [16, 9.5],
        [17, 11],
        [17, 14.5],
      ],
      [0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7],
      p,
    ),
    path('M10 17.5L14 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'baby-bottle': P(5, ['swing'], swing(ALL, [12, 21.5], 10)),
  'bottle-warmer': P(8, ['lift'], ...stagger([6, 7], { x: 0, y: -1.2 })),
  'bottle-sterilizer': P(5, ['lift'], lift(0, [12, 14.71], 1)),
}
