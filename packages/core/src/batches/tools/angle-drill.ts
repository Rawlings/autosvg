// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, press, pulse, rattle, wave } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'angle-drill': 'tools',
  'magnetic-drill': 'tools',
  'wall-chaser': 'tools',
  'concrete-saw': 'tools',
  'chop-saw': 'tools',
  'metal-nibbler': 'tools',
  'electric-shear': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'angle-drill': (p) => [
    rect(2.5, 5, 12, 6.5, R(2.5, p, 3.25)),
    rect(14.5, 3.5, 6, 10, R(2, p, 3)),
    poly(
      [
        [15.5, 13.5],
        [19.5, 13.5],
        [19, 17],
        [16, 17],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M17.5 17L17.5 21.5'),
    pline(
      [
        [5, 11.5],
        [5, 15.5],
        [11, 15.5],
        [11, 11.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
  ],
  'magnetic-drill': (p) => [
    rect(2.5, 17.5, 13, 4, R(1, p, 2)),
    rect(3.5, 2.5, 3.5, 15, R(0.5, p, 1.75)),
    rect(7, 4.5, 8, 7.5, R(2, p, 3.75)),
    path('M10 12L12.5 12L12.5 15.5L11.25 17L10 15.5Z'),
    path('M15 8L18 8M18 8L20 4.5M18 8L21.5 10M18 8L17.5 12'),
  ],
  'wall-chaser': () => [
    path('M13 7L9 7C5.5 7 3 9.5 3 13S5.5 19 9 19L13 19Z'),
    path('M5.26 8.19C3.5 3 12 1.5 11.5 7'),
    path('M13 10.5L21 10.5'),
    path('M13 15.5L21 15.5'),
    path('M17.5 2.5L17.5 21.5'),
  ],
  'concrete-saw': (p) => [
    path(
      'M12.5 14L14 14L11.2 17.2L12.2 18.2L8 18.5L8 20L4.8 17.2L3.8 18.2L3.5 14L2 14L4.8 10.8L3.8 9.8L8 9.5L8 8L11.2 10.8L12.2 9.8Z',
    ),
    path('M8 14L14 11.5'),
    rect(14, 8, 6.5, 7, R(1.5, p, 3.25)),
    pline(
      [
        [18.5, 8],
        [20, 3],
        [22, 3],
      ],
      [0, 1, 0],
      p,
    ),
    path('M14 18L22 18'),
    round(17.5, 16.5, 1.5, p),
  ],
  'chop-saw': (p) => [
    rect(2.5, 18.5, 19, 3, R(1, p, 1.5)),
    path('M4.5 10C4.5 7 7 4.5 10 4.5S15.5 7 15.5 10Z'),
    path('M15 10L14.5 13L13 12L12 15L10.8 13.8L8 15.5L8 13.5L5 13.5L5 10'),
    pline(
      [
        [19.5, 18.5],
        [19.5, 9.5],
        [14.79, 7.33],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [10, 4.5],
        [8, 2],
        [4, 2.5],
      ],
      [0, 1, 0],
      p,
    ),
    rect(2.5, 15.5, 4, 3, R(0.5, p, 1.5)),
  ],
  'metal-nibbler': (p) => [
    rect(2.5, 3, 11.5, 6.5, R(2.5, p, 3.25)),
    poly(
      [
        [4.5, 9.5],
        [8.5, 9.5],
        [7.5, 15],
        [3.5, 15],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [14, 3],
        [20, 3],
        [20, 10],
        [14, 10],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(15.5, 10, 3, 7, R(0.5, p, 1.5)),
    path('M2.5 17L15.5 17L15.5 19L18.5 19L18.5 17L21.5 17'),
    path('M9.5 21.5C10.3 19.7 12.2 19.7 13 21.5M14.5 22C15.3 20.5 17.2 20.5 18 22'),
  ],
  'electric-shear': (p) => [
    rect(3, 5.5, 10.5, 7, R(2.5, p, 3.5)),
    poly(
      [
        [13.5, 6],
        [22, 8],
        [13.5, 9.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [13.5, 11.5],
        [22, 11],
        [16.5, 14.5],
        [13.5, 13.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M5.5 12.5L4 19L8 19L10 12.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'angle-drill': P(5, ['spin'], rattle([2, 3], [17.5, 17.5], 0.8)),
  'magnetic-drill': P(5, ['press'], press([2, 3], [11, 10.75], 1)),
  'wall-chaser': P(5, ['rattle'], rattle([2, 3], [17, 13], 0.9)),
  'concrete-saw': P(6, ['rattle'], rattle(0, [8, 14], 0.8)),
  'chop-saw': P(6, ['press'], on([1, 2, 3, 4], [19.5, 18.5], pulse(1, { t: 0, w: 0.6, r: -8 }))),
  'metal-nibbler': P(6, ['press'], press(3, [17, 17], 1.2)),
  'electric-shear': P(
    4,
    ['press'],
    on(2, [13.5, 11.5], wave(1, { n: 2, r: 8 })),
    on(1, [13.5, 8.5], pulse(1, { t: 0.1, w: 0.6, r: 4 })),
  ),
}
