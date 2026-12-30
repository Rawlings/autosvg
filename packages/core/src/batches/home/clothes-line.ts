// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, pulse, rattle, stagger, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'clothes-line': 'home',
  'laundry-bag': 'home',
  'laundry-hamper': 'home',
  'soap-dish': 'home',
  'soap-bubbles': 'home',
  'shower-caddy': 'home',
  'shower-curtain': 'home',
  'bath-mat': 'home',
  'drain-strainer': 'home',
  'squeeze-bottle': 'home',
}

export const recipes: Record<string, Recipe> = {
  'clothes-line': (p) => [
    path('M2.5 5C8 8.5 16 8.5 21.5 5'),
    path('M4.5 10L7 7.5L11 7.5L13.5 10L12 12L11 11.3L11 18.5L7 18.5L7 11.3L6 12Z'),
    rect(15.5, 7.5, 4.5, 12, R(1, p, 2.25)),
    path('M15.5 10.5L20 10.5'),
  ],
  'laundry-bag': (p) => [
    path('M9 7C5.5 9.5 3.5 13 3.5 17C3.5 20 5.5 21.5 8 21.5L16 21.5C18.5 21.5 20.5 20 20.5 17C20.5 13 18.5 9.5 15 7Z'),
    path('M9 7L7 2.5L17 2.5L15 7Z'),
    poly(
      [
        [8.5, 13],
        [10.5, 11.5],
        [13.5, 11.5],
        [15.5, 13],
        [14.5, 15],
        [14, 14.7],
        [14, 18],
        [10, 18],
        [10, 14.7],
        [9.5, 15],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'laundry-hamper': (p) => [
    rect(3.5, 7.5, 17, 3, R(1.5, p, 1.5)),
    pline(
      [
        [5, 10.5],
        [6.5, 21.5],
        [17.5, 21.5],
        [19, 10.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M6 7.5C5 3 10 2 11.5 5C13 2 19 3 18 7.5'),
    path('M9 13.5L9.5 18.5'),
    path('M12 13.5L12 18.5'),
    path('M15 13.5L14.5 18.5'),
  ],
  'soap-dish': (p) => [
    path('M2.5 15L21.5 15C21 18.5 18.5 20.5 15.5 20.5L8.5 20.5C5.5 20.5 3 18.5 2.5 15Z'),
    rect(5.5, 9, 12, 6, R(3, p, 3)),
    round(17, 4.5, 2, p),
    round(12.5, 5.5, 1, p),
  ],
  'soap-bubbles': (p) => [
    round(9, 14.5, 6.5, p),
    round(17, 7, 4.5, p),
    round(18, 18, 2.5, p),
    path('M5.5 13.5C5.9 11.9 7 10.8 8.5 10.5'),
  ],
  'shower-caddy': (p) => [
    path('M12 7L12 5.8C12 4.8 14.5 4.8 14.5 3.8S11 1.8 10 3.8'),
    pline(
      [
        [4, 21],
        [4, 7],
        [20, 7],
        [20, 21],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M4 14L20 14'),
    path('M4 21L20 21'),
    rect(7, 9.5, 3.5, 4.5, R(1, p, 1.75)),
    rect(13, 16.5, 5, 4.5, R(1, p, 2.25)),
  ],
  'shower-curtain': () => [
    path('M2.5 3.5L21.5 3.5'),
    path('M4.5 7L19.5 7L19.5 20C18.25 21.3 17 21.3 15.75 20S13.25 18.7 12 20S9.5 21.3 8.25 20S5.75 18.7 4.5 20Z'),
    path('M6 3.5L6 7'),
    path('M12 3.5L12 7'),
    path('M18 3.5L18 7'),
    path('M8.5 10L8.5 17.5'),
    path('M15.5 10L15.5 17.5'),
  ],
  'bath-mat': (p) => [
    rect(2.5, 4, 19, 16, R(3, p, 8)),
    path('M8.5 11C10.5 11 10.5 13 10 14.5S9.5 17 8.5 17S7.5 16 7 14.5S6.5 11 8.5 11Z'),
    path('M15.5 9C17.5 9 17.5 11 17 12.5S16.5 15 15.5 15S14.5 14 14 12.5S13.5 9 15.5 9Z'),
    dot(8.5, 8.5),
    dot(15.5, 7),
  ],
  'drain-strainer': (p) => [
    round(12, 12, 9.5, p),
    path('M8.5 8.5L8.5 15.5'),
    path('M12 6L12 18'),
    path('M15.5 8.5L15.5 15.5'),
  ],
  'squeeze-bottle': (p) => [
    path(
      'M7 20L7 11C7 9 9 8 10 7.5L14 7.5C15 8 17 9 17 11L17 20C17 21 16.5 21.5 15.5 21.5L8.5 21.5C7.5 21.5 7 21 7 20Z',
    ),
    poly(
      [
        [9.5, 7.5],
        [11.2, 2.5],
        [12.8, 2.5],
        [14.5, 7.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7 12L17 12'),
    path('M7 17.5L17 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'clothes-line': P(4, ['swing'], swing(1, [9, 7.5], 6), swing([2, 3], [17.75, 7.5], -6)),
  'laundry-bag': P(3, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'laundry-hamper': P(6, ['lift'], lift(2, [11.99, 7.5], 1)),
  'soap-dish': P(4, ['lift'], ...stagger([2, 3], { x: 0, y: -1.2 })),
  'soap-bubbles': P(4, ['lift'], lift(1, [17, 7], 1.2), lift(2, [18, 18], 0.8)),
  'shower-caddy': P(6, ['swing'], swing(ALL, [12, 2.5], 6)),
  'shower-curtain': P(
    7,
    ['swing'],
    on([5, 6], [12, 13.75], wave(1, { n: 2, x: 1.2 })),
    on(1, [12, 7], pulse(1, { t: 0.4, w: 0.6, h: -0.03 })),
  ),
  'bath-mat': P(5, ['pop'], pop([1, 3], [8.5, 12.5], 0.12)),
  'drain-strainer': P(
    4,
    ['spin'],
    on([1, 2, 3], [12, 12], wave(1, { n: 2, r: 20 })),
    on(0, [12, 12], pulse(1, { t: 0.4, w: 0.6, s: 0.04 })),
  ),
  'squeeze-bottle': P(4, ['press'], on(0, [12, 21.5], pulse(1, { h: -0.1 }))),
}
