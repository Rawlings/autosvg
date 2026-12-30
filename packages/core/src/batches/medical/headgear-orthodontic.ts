// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'headgear-orthodontic': 'medical',
  suppository: 'medical',
  'inhaler-capsule': 'medical',
  'dry-powder-inhaler': 'medical',
  'finger-cot': 'medical',
  'corn-cushion': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'headgear-orthodontic': () => [
    path('M4 5C3 24 21 24 20 5'),
    path('M8.5 5C8 14.5 16 14.5 15.5 5'),
    path('M12 12.13L12 19.25'),
  ],
  suppository: () => [
    path(
      'M19.36 4.64C20.07 8.17 18.3 11.35 16.18 13.47L10.88 18.78C10.17 19.49 8.9 19.63 8.05 18.78L5.22 15.95C4.37 15.1 4.51 13.83 5.22 13.12L10.53 7.82C12.65 5.7 15.83 3.93 19.36 4.64Z',
    ),
  ],
  'inhaler-capsule': (p) => [
    poly(
      [
        [2.43, 16.62],
        [11.62, 7.43],
        [16.57, 12.38],
        [7.38, 21.57],
      ],
      [3.5, 3.5, 3.5, 3.5],
      p,
    ),
    path('M7 12L12 17'),
    dot(16.5, 6),
    dot(20, 4),
    dot(20, 9),
  ],
  'dry-powder-inhaler': (p) => [
    round(12, 13.5, 8, p),
    path('M8.5 6.3L8.5 4C8.5 3.2 9.2 2.5 10 2.5L14 2.5C14.8 2.5 15.5 3.2 15.5 4L15.5 6.3'),
    round(12, 13.5, 3, p),
    path('M12 10.5L12 13.5'),
  ],
  'finger-cot': (p) => [path('M8 17.5L8 7C8 1.5 16 1.5 16 7L16 17.5'), rect(6, 17.5, 12, 4, R(2, p, 2))],
  'corn-cushion': (p) => [rect(2.5, 6, 19, 12, R(6, p, 6)), round(12, 12, 3, p), dot(6, 12), dot(18, 12)],
}

export const poses: Record<string, PoseSpec> = {
  'headgear-orthodontic': P(3, ['swing'], swing(ALL, [12, 5], 5)),
  suppository: P(1, ['lift'], lift(ALL, [12.08, 11.92], 1)),
  'inhaler-capsule': P(5, ['stagger'], ...stagger([2, 3, 4], { x: 1, y: -1 })),
  'dry-powder-inhaler': P(4, ['swing'], swing(3, [12, 13.5], 60)),
  'finger-cot': P(2, ['press'], press(ALL, [12, 21.5], 1)),
  'corn-cushion': P(4, ['press'], press(ALL, [12, 12], 1)),
}
