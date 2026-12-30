// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'circular-knitting-hoop': 'fashion',
  'crochet-hook': 'fashion',
  'embroidery-hoop': 'fashion',
  'tatting-shuttle': 'fashion',
  'serger-machine': 'fashion',
  'embroidery-machine': 'fashion',
  'pinking-shears': 'fashion',
  'fabric-shears': 'fashion',
  'rotary-cutter': 'fashion',
  'seam-ripper': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'circular-knitting-hoop': () => [
    path('M3 12C3 10 7 8.5 12 8.5S21 10 21 12S17 15.5 12 15.5S3 14 3 12Z'),
    path('M3 12L3 16.5C3 18.5 7 20 12 20S21 18.5 21 16.5L21 12'),
    path('M5 9.8L5 5M9.5 8.63L9.5 3.63M14.5 8.63L14.5 3.63M19 9.8L19 5'),
  ],
  'crochet-hook': (p) => [
    path('M4 19.5L18 5.5C20 3.5 21.5 6 19.5 7.5'),
    poly(
      [
        [5.61, 17.27],
        [11.27, 11.61],
        [13.39, 13.73],
        [7.73, 19.39],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M17 6.5C12 5.5 7 6.5 8 9.5S6 13.5 3.5 12.5'),
  ],
  'embroidery-hoop': (p) => [
    round(12, 13.5, 8, p),
    round(12, 13.5, 5.5, p),
    rect(10, 2.5, 4, 3, R(0.5, p, 1.5)),
    path(
      'M12 16.5C9.8 15 8.5 13.9 8.5 12.5C8.5 10.7 11.1 10.2 12 12C12.9 10.2 15.5 10.7 15.5 12.5C15.5 13.9 14.2 15 12 16.5Z',
    ),
  ],
  'tatting-shuttle': (p) => [
    path('M3.5 20C3.5 11 10.5 4 19.5 4C19.5 13 12.5 20 3.5 20Z'),
    round(11.5, 12, 2, p),
    path('M12.91 13.41C16 15.5 15 19.5 18 19.5S21 16.5 20 15.5'),
  ],
  'serger-machine': (p) => [
    rect(3, 12, 18, 9, R(2, p, 4.5)),
    poly(
      [
        [4.5, 9],
        [6, 3.5],
        [8, 3.5],
        [9.5, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [9.5, 9],
        [11, 3.5],
        [13, 3.5],
        [14.5, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [14.5, 9],
        [16, 3.5],
        [18, 3.5],
        [19.5, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7 9v3M12 9v3M17 9v3'),
    round(8, 16.5, 1.5, p),
  ],
  'embroidery-machine': (p) => [
    poly(
      [
        [3, 3.5],
        [20.5, 3.5],
        [20.5, 10],
        [15.5, 10],
        [15.5, 8.5],
        [8.5, 8.5],
        [8.5, 17],
        [20.5, 17],
        [20.5, 20.5],
        [3, 20.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M18 10L18 12.8'),
    path('M13.5 14.5C13.5 13.5 15.5 12.8 18 12.8S21.5 13.5 21.5 14.5'),
  ],
  'pinking-shears': (p) => [
    path('M3 6.5L6 3.5L9 6.5L12 3.5L15 6.5L18 3.5L21 6.5'),
    path('M9.01 16.27L17 9'),
    path('M14.99 16.27L7 9'),
    round(7, 18.5, 3, p),
    round(17, 18.5, 3, p),
    dot(12, 13.5),
  ],
  'fabric-shears': (p) => [
    path('M2.5 17.5L10.5 17.5L15.2 14.1'),
    path('M2.5 17.5L15 8'),
    round(17.5, 6.5, 3, p),
    rect(14, 13.5, 7, 6.5, R(3, p, 3.25)),
    dot(9.5, 15),
  ],
  'rotary-cutter': (p) => [
    round(8, 16, 5, p),
    dot(8, 16),
    path('M9 12.5L17.3 4.2C19.1 2.4 21.6 4.9 19.8 6.7L12.68 14.24'),
  ],
  'seam-ripper': (p) => [
    poly(
      [
        [2.55, 18.62],
        [9.62, 11.55],
        [12.45, 14.38],
        [5.38, 21.45],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M11.04 12.97L15 9'),
    path('M21 3L15 9C14 10.5 15.5 12.5 17.5 11.5L20.28 8.95'),
    dot(20.5, 8.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'circular-knitting-hoop': P(3, ['spin'], rattle(ALL, [12, 11.82], 0.8), rattle(2, [12, 6.71], 1)),
  'crochet-hook': P(3, ['hook'], rattle(ALL, [11.97, 12.13], 1), swing(2, [17, 6.5], 4)),
  'embroidery-hoop': P(4, ['stitch'], pop(3, [12, 13.69], 0.15)),
  'tatting-shuttle': P(3, ['dart'], rattle([0, 1], [11.5, 12], 1), on(2, [13, 13.5], wave(1, { n: 2, r: 6 }))),
  'serger-machine': P(6, ['stitch'], rattle([1, 2, 3], [12, 6.25], 0.8), press(0, [12, 16.5], 0.8)),
  'embroidery-machine': P(3, ['stitch'], press(1, [18, 11.4], 1.5), rattle(2, [17.5, 13.65], 0.8)),
  'pinking-shears': P(6, ['snip'], swing([1, 4], [12, 13.5], 8), swing([2, 3], [12, 13.5], -8)),
  'fabric-shears': P(5, ['snip'], swing([1, 2], [9.5, 15], 8), swing([0, 3], [9.5, 15], -8)),
  'rotary-cutter': P(3, ['roll'], rattle(ALL, [11.71, 21], 1.2), swing(0, [8, 16], 30)),
  'seam-ripper': P(4, ['pick'], swing(ALL, [3.38, 20.62], 8)),
}
