// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pulse, wave } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lip-gloss': 'beauty',
  'lip-liner': 'beauty',
  'foundation-bottle': 'beauty',
  'concealer-wand': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'lip-gloss': (p) => [
    rect(4, 10.5, 8, 11, R(2.5, p, 4)),
    rect(6, 7.5, 4, 3, R(0.75, p, 1.5)),
    rect(15, 2.5, 5, 8, R(1.5, p, 2.5)),
    path('M17.5 10.5L17.5 16'),
    path('M16.25 16H18.75V19C18.75 20.75 16.25 20.75 16.25 19Z'),
  ],
  'lip-liner': (p) => [
    poly(
      [
        [17, 3],
        [21, 7],
        [15, 13],
        [10.5, 13.5],
        [11, 9],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M15 5L19 9'),
    path('M2.5 17C4.5 14.5 6.5 14 8 15C9.5 14 11.5 14.5 13.5 17C11.5 20.5 10 21 8 21S4.5 20.5 2.5 17Z'),
    path('M2.5 17C5 18 11 18 13.5 17'),
  ],
  'foundation-bottle': (p) => [
    rect(5.5, 10, 13, 11.5, R(3, p, 5.75)),
    rect(9.5, 7, 5, 3, R(0.75, p, 1.5)),
    path('M12 7L12 3.5'),
    path('M8.5 3.5L14.5 3.5L14.5 5'),
    path('M12 13C13.2 14.8 14.25 15.8 14.25 17A2.25 2.25 0 0 1 9.75 17C9.75 15.8 10.8 14.8 12 13Z'),
  ],
  'concealer-wand': (p) => [
    poly(
      [
        [16.5, 2.5],
        [21.5, 7.5],
        [15, 14],
        [10, 9],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M12.5 11.5L8.75 15.25'),
    path('M8.75 15.25C10.25 16.75 9 19 7 20S2.75 21.25 4 18.5C5 16.5 7.25 13.75 8.75 15.25Z'),
    path('M12.5 20.5C14.5 18.5 16.5 21.5 20.5 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lip-gloss': P(
    5,
    ['dip'],
    on([2, 3, 4], [17.5, 11.41], pulse(1, { t: 0, w: 0.8, y: 1.2 })),
    on(0, [8, 21.5], pulse(1, { t: 0.4, w: 0.6, s: 0.04 })),
  ),
  'lip-liner': P(
    4,
    ['draw'],
    on([0, 1], [10.5, 13.5], wave(1, { n: 2, r: 8 })),
    on([2, 3], [8, 17.76], pulse(1, { t: 0.4, w: 0.6, s: 0.06 })),
  ),
  'foundation-bottle': P(
    5,
    ['press'],
    on([2, 3], [11.5, 5.25], pulse(1, { t: 0, w: 0.6, y: 1.2 })),
    on(4, [12, 16.13], pulse(1, { t: 0.4, w: 0.6, s: 0.12 })),
  ),
  'concealer-wand': P(
    4,
    ['dab'],
    on([0, 1, 2], [12.26, 11.91], pulse(1, { t: 0, w: 0.6, x: -0.8, y: 0.8 })),
    on(3, [12.5, 19.75], pulse(1, { t: 0.4, w: 0.6, s: 0.1 })),
  ),
}
