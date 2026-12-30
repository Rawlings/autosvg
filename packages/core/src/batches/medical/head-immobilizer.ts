// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'head-immobilizer': 'medical',
  'trauma-shears': 'medical',
  'thermal-blanket': 'medical',
  'bag-valve-mask': 'medical',
  'trauma-bag': 'medical',
  'crash-cart': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'head-immobilizer': (p) => [
    round(12, 10.5, 4.5, p),
    poly(
      [
        [2.5, 5.5],
        [7.5, 4],
        [7.5, 17],
        [2.5, 17],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [21.5, 5.5],
        [16.5, 4],
        [16.5, 17],
        [21.5, 17],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7.5 7.5C10.5 6.5 13.5 6.5 16.5 7.5'),
    path('M2.5 19.5L21.5 19.5'),
    dot(10.5, 11),
    dot(13.5, 11),
  ],
  'trauma-shears': (p) => [
    round(6, 6.5, 3, p),
    round(6.5, 17.5, 3.5, p),
    path('M8.5 8.2L21.5 16.5L20 19L7.44 9.13'),
    path('M9 15L18 4L20.5 5.5L11 17'),
  ],
  'thermal-blanket': (p) => [
    round(12, 6, 3.5, p),
    path(
      'M9 10.5C5.5 11.5 4.5 15.5 3.5 21.5L6.5 20.5L9.5 21.5L12 20.5L14.5 21.5L17.5 20.5L20.5 21.5C19.5 15.5 18.5 11.5 15 10.5L12 13Z',
    ),
    path('M12 13L12 20.5'),
    path('M7.5 16.5L9.5 15M14.5 17.5L16.5 16'),
  ],
  'bag-valve-mask': (p) => [
    path('M11 7.5C13 2 19.5 2 21.5 7.5C19.5 13 13 13 11 7.5Z'),
    rect(6.5, 6, 4.5, 3, R(0.5, p, 1.5)),
    path('M8.8 9L8.8 11.5C5.3 11.5 3.8 14.5 3.3 19L14.3 19C13.8 14.5 12.3 11.5 8.8 11.5'),
    rect(2.5, 19, 12.5, 2, R(1, p, 1)),
  ],
  'trauma-bag': (p) => [
    rect(2.5, 7.5, 19, 14, R(3.5, p, 7)),
    path('M8.5 7.5L8.5 5A2.5 2.5 0 0 1 11 2.5L13 2.5A2.5 2.5 0 0 1 15.5 5L15.5 7.5'),
    path('M12 11.5L12 17.5M9 14.5L15 14.5'),
    path('M6 7.5L6 21.5'),
    path('M18 7.5L18 21.5'),
  ],
  'crash-cart': (p) => [
    rect(4.5, 10, 15, 8, R(1.5, p, 4)),
    path('M4.5 14L19.5 14'),
    rect(6.5, 2.5, 11, 7.5, R(1.5, p, 3.75)),
    path('M9 6.5L10.5 6.5L11.5 5L13 8L14 6.5L15 6.5'),
    round(7, 20, 1.5, p),
    round(17, 20, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'head-immobilizer': P(7, ['press'], press(1, [2.5, 10.76], 0.8), press(2, [21.5, 10.76], 0.8)),
  'trauma-shears': P(4, ['press'], press(0, [6, 9.5], 0.8), press(1, [6.5, 14], 0.8)),
  'thermal-blanket': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'bag-valve-mask': P(4, ['press'], press(0, [11, 7.5], 0.8)),
  'trauma-bag': P(5, ['swing'], swing(ALL, [12, 2.5], 6)),
  'crash-cart': P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
}
