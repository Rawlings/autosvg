// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'clothing-steamer': 'fashion',
  'zipper-pull': 'fashion',
  'snap-fastener': 'fashion',
  'hook-and-eye': 'fashion',
  buckle: 'fashion',
  'lace-trim': 'fashion',
  'ribbon-spool': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'clothing-steamer': (p) => [
    rect(3.5, 3, 11, 5.5, R(2.5, p, 2.75)),
    path('M6.5 8.5L7.5 18.5C7.5 20.5 8.5 21 10 21S12.5 20.5 12.5 18.5L13.29 8.14'),
    dot(10, 12.5),
    path('M17.5 3C16 5 19 5.5 17.5 7.5'),
    path('M20.5 7C19 9 22 9.5 20.5 11.5'),
  ],
  'zipper-pull': (p) => [
    rect(8, 2.5, 8, 6, R(2, p, 3)),
    path('M10.5 8.5L10.5 11.62M13.5 8.5L13.5 11.62'),
    poly(
      [
        [9.5, 11.5],
        [14.5, 11.5],
        [16, 21.5],
        [8, 21.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    round(12, 17.5, 1.5, p),
  ],
  'snap-fastener': (p) => [round(8, 8, 5.5, p), round(8, 8, 2, p), round(16, 16, 5.5, p), dot(16, 16)],
  'hook-and-eye': (p) => [
    round(4.5, 6.5, 2, p),
    round(4.5, 17.5, 2, p),
    path('M6.5 6.5C10 6.5 8 10.5 11 10.5L12.5 10.5C14.5 10.5 14.5 13.5 12.5 13.5L11 13.5C8 13.5 10 17.5 6.5 17.5'),
    round(19.5, 6.5, 2, p),
    round(19.5, 17.5, 2, p),
    path('M17.5 6.5C15.5 6.5 16.5 10 16 12S16.5 17.5 17.5 17.5'),
  ],
  buckle: (p) => [
    rect(7, 4.5, 9, 15, R(3, p, 4.5)),
    path('M7 9L2.5 9L2.5 15L7 15'),
    path('M16 9L18.5 9L21.5 12L18.5 15L16 15'),
    path('M7 12L18 12'),
  ],
  'lace-trim': (p) => [
    path(
      'M2.5 5.5L21.5 5.5L21.5 14.5C20.3 19.5 16.4 19.5 15.17 14.5C13.97 19.5 10.03 19.5 8.83 14.5C7.63 19.5 3.7 19.5 2.5 14.5Z',
    ),
    path('M2.5 9L21.5 9'),
    round(5.5, 13.5, 1, p),
    round(12, 13.5, 1, p),
    round(18.5, 13.5, 1, p),
  ],
  'ribbon-spool': (p) => [
    round(9.5, 9.5, 7, p),
    round(9.5, 9.5, 2, p),
    path('M16.5 9.5L16.5 21.5L19 19.5L21.5 21.5L21.5 9.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'clothing-steamer': P(5, ['steam'], rattle([0, 1, 2], [9, 12], 0.8), ...stagger([3, 4], { x: 0, y: -1.5 })),
  'zipper-pull': P(4, ['dangle'], swing([2, 3], [12, 9], 14)),
  'snap-fastener': P(4, ['snap'], press([2, 3], [16, 16], 1.4), pop([0, 1], [8, 8], 0.08)),
  'hook-and-eye': P(6, ['hook'], rattle([0, 1, 2], [8.25, 12], 1.2)),
  buckle: P(4, ['clasp'], swing(3, [7, 12], 14)),
  'lace-trim': P(5, ['flutter'], swing(ALL, [12, 5.5], 4)),
  'ribbon-spool': P(3, ['unroll'], rattle(1, [9.5, 9.5], 0.8), swing(2, [16.5, 9.5], -8)),
}
