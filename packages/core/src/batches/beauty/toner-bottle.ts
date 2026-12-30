// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pulse, wave } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'toner-bottle': 'beauty',
  'micellar-water': 'beauty',
  'cotton-pad': 'beauty',
  'facial-roller': 'beauty',
  'gua-sha': 'beauty',
  'jade-comb': 'beauty',
  'eye-patch-mask': 'beauty',
  'perfume-atomizer': 'beauty',
  'roll-on-perfume': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'toner-bottle': (p) => [
    rect(7, 8, 10, 13.5, R(2.5, p, 5)),
    rect(9, 2.5, 6, 5.5, R(1, p, 2.75)),
    path('M7 12.5L17 12.5'),
    path('M7 17.5L17 17.5'),
  ],
  'micellar-water': (p) => [
    rect(5.5, 8, 13, 13.5, R(3, p, 6.5)),
    rect(9, 2.5, 6, 3, R(1, p, 1.5)),
    path('M10.5 5.5L10.5 8'),
    path('M13.5 5.5L13.5 8'),
    round(10.5, 13.5, 2.5, p),
    round(14.5, 17.5, 1.5, p),
  ],
  'cotton-pad': (p) => [
    round(12, 12, 9.5, p),
    path(
      'M18.14 10.81A6.25 6.25 0 0 1 18.14 13.19M17.18 15.49A6.25 6.25 0 0 1 15.49 17.18M13.19 18.14A6.25 6.25 0 0 1 10.81 18.14M8.51 17.18A6.25 6.25 0 0 1 6.82 15.49M5.86 13.19A6.25 6.25 0 0 1 5.86 10.81M6.82 8.51A6.25 6.25 0 0 1 8.51 6.82M10.81 5.86A6.25 6.25 0 0 1 13.19 5.86M15.49 6.82A6.25 6.25 0 0 1 17.18 8.51',
    ),
  ],
  'facial-roller': (p) => [
    rect(8, 2.5, 8, 6, R(3, p, 3)),
    pline(
      [
        [8, 5.5],
        [5, 5.5],
        [5, 9.5],
        [12, 12.5],
        [19, 9.5],
        [19, 5.5],
        [16, 5.5],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    rect(10.5, 12.5, 3, 6, R(1, p, 1.5)),
    rect(9.5, 18.5, 5, 3, R(1.5, p, 1.5)),
  ],
  'gua-sha': (p) => [
    path(
      'M4.5 8.5C4.5 4 9.5 1.5 12.5 5.5C15.5 2 20.5 4 20 9C19.5 15.5 14 21 8.5 21C5 21 3 18 5 15.5C7 13 4.5 11.5 4.5 8.5Z',
    ),
    round(14.5, 9, 1.5, p),
  ],
  'jade-comb': (p) => [
    path('M3 13C3 7 7 3.5 12 3.5S21 7 21 13Z'),
    path('M5 13V19.5M8.5 13V20.5M12 13V20.5M15.5 13V20.5M19 13V19.5'),
    round(12, 8.5, 1.5, p),
  ],
  'eye-patch-mask': () => [
    path('M3 6.5C5 9.5 8.5 9.5 10.5 6.5M13.5 6.5C15.5 9.5 19 9.5 21 6.5'),
    path('M2.5 12C5 15 8.5 15 11 12C11 16 9 17.5 6.75 17.5S2.5 16 2.5 12Z'),
    path('M13 12C15.5 15 19 15 21.5 12C21.5 16 19.5 17.5 17.25 17.5S13 16 13 12Z'),
  ],
  'perfume-atomizer': (p) => [
    round(8.5, 14.5, 6, p),
    rect(6.5, 5.5, 4, 3, R(0.75, p, 1.5)),
    path('M8.5 5.5L8.5 3.5'),
    path('M8.5 3.5L12.5 3.5C15.5 3.5 17 5.5 17.75 7.5'),
    round(18.5, 10.5, 3, p),
  ],
  'roll-on-perfume': (p) => [
    rect(7.5, 11, 9, 10.5, R(2.5, p, 4.5)),
    rect(8, 7.5, 8, 3.5, R(0.75, p, 1.75)),
    round(12, 5, 2.5, p),
    path('M12 13.5C13 15 14 15.75 14 17A2 2 0 0 1 10 17C10 15.75 11 15 12 13.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'toner-bottle': P(
    4,
    ['shake'],
    on(ALL, [12, 21.5], wave(1, { n: 2, r: 6 })),
    on(1, [12, 5.25], pulse(1, { t: 0.4, w: 0.6, y: -0.8 })),
  ),
  'micellar-water': P(
    6,
    ['bubble'],
    on(4, [10.5, 13.5], pulse(1, { t: 0, w: 0.7, y: -1 })),
    on(5, [14.5, 17.5], pulse(1, { t: 0.3, w: 0.7, y: -1.2 })),
  ),
  'cotton-pad': P(
    2,
    ['dab'],
    on(0, [12, 12], pulse(1, { t: 0, w: 0.6, s: -0.06 })),
    on(1, [12, 12], wave(1, { n: 1, r: 12 })),
  ),
  'facial-roller': P(
    4,
    ['roll'],
    on(0, [12, 5.5], wave(1, { n: 2, y: 0.8 })),
    on(ALL, [12, 12], pulse(1, { t: 0.3, w: 0.6, y: -0.8 })),
  ),
  'gua-sha': P(
    2,
    ['glide'],
    on(ALL, [12.12, 12.25], wave(1, { n: 2, x: 1, y: -0.8 })),
    on(1, [14.5, 9], pulse(1, { t: 0.3, w: 0.6, s: 0.2 })),
  ),
  'jade-comb': P(
    3,
    ['comb'],
    on(ALL, [12, 12], wave(1, { n: 2, x: 1.2 })),
    on(1, [12, 13], pulse(1, { t: 0.3, w: 0.6, v: 0.08 })),
  ),
  'eye-patch-mask': P(
    3,
    ['soothe'],
    on([1, 2], [12, 14.75], pulse(1, { t: 0, w: 0.7, y: -0.8 })),
    on(0, [12, 7.63], pulse(1, { t: 0.3, w: 0.6, v: -0.3 })),
  ),
  'perfume-atomizer': P(
    5,
    ['spray'],
    on(4, [18.5, 10.5], pulse(1, { t: 0, w: 0.6, s: -0.2 })),
    on(2, [8.5, 5.5], pulse(1, { t: 0.3, w: 0.6, y: 0.8 })),
  ),
  'roll-on-perfume': P(
    4,
    ['roll'],
    on(2, [12, 5], pulse(1, { t: 0, w: 0.6, y: -0.8 })),
    on(3, [12, 16.25], pulse(1, { t: 0.3, w: 0.6, s: 0.15 })),
  ),
}
