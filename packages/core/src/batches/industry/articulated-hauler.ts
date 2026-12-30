// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'articulated-hauler': 'industry',
  'rock-breaker': 'industry',
  'auger-drill': 'industry',
  'post-hole-digger': 'industry',
  'rebar-cutter': 'industry',
  'rebar-mesh': 'industry',
  'steel-beam': 'industry',
  'steel-column': 'industry',
  'rebar-bender': 'industry',
  'rebar-bundle': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'articulated-hauler': (p) => [
    poly(
      [
        [9.5, 7],
        [22, 7],
        [20, 13],
        [11, 13],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [2.5, 13],
        [2.5, 7.5],
        [4, 5],
        [7, 5],
        [7, 13],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M7 12L10.76 12'),
    round(5, 16.5, 2.5, p),
    round(12.5, 16.5, 2.5, p),
    round(19, 16.5, 2.5, p),
  ],
  'rock-breaker': (p) => [
    poly(
      [
        [14.5, 5.5],
        [19, 2.5],
        [21.5, 6],
        [16.5, 8.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [13.27, 5.01],
        [17.87, 8.86],
        [12.73, 14.99],
        [8.13, 11.14],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M10.5 13L7.5 16.5'),
    poly(
      [
        [2.5, 21.5],
        [3.5, 18],
        [7.5, 16.5],
        [11.5, 17.5],
        [13.5, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [7.5, 16.5],
        [6.5, 19],
        [8.5, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'auger-drill': (p) => [
    rect(7, 3, 10, 5, R(2, p, 2.5)),
    path('M3 5.5L7 5.5'),
    path('M17 5.5L21 5.5'),
    path('M12 8L12 21'),
    path('M8.5 11.5L15.5 9.8M8.5 15.5L15.5 13.3M9 19.5L15 17'),
  ],
  'post-hole-digger': () => [
    path('M9 12.5L9 3M15 12.5L15 3M7.5 3L10.5 3M13.5 3L16.5 3M9 10L15 10'),
    dot(12, 10),
    path('M10.5 12.5L7.5 12.5C6.5 15.5 7 19 10 21.5C10.8 19 10.8 15.5 10.5 12.5Z'),
    path('M13.5 12.5L16.5 12.5C17.5 15.5 17 19 14 21.5C13.2 19 13.2 15.5 13.5 12.5Z'),
    path('M2.5 17.5L5 17.5M19 17.5L21.5 17.5'),
  ],
  'rebar-cutter': (p) => [
    poly(
      [
        [12, 12],
        [7.5, 9],
        [8, 3],
        [11, 5.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [12, 12],
        [16.5, 9],
        [16, 3],
        [13, 5.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7.5 16L12 12L16.5 16'),
    poly(
      [
        [6.2, 15.15],
        [8.8, 16.65],
        [5.8, 21.85],
        [3.2, 20.35],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [15.2, 16.65],
        [17.8, 15.15],
        [20.8, 20.35],
        [18.2, 21.85],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M2.5 5.5L21.5 5.5M3.5 4L5 7M19 4L20.5 7'),
  ],
  'rebar-mesh': () => [
    path('M7 3L7 21'),
    path('M12 3L12 21'),
    path('M17 3L17 21'),
    path('M3 7L21 7'),
    path('M3 12L21 12'),
    path('M3 17L21 17'),
  ],
  'steel-beam': () => [
    path('M3 7h11v2.5H9.5v8H14V20H3v-2.5h4.5v-8H3z'),
    path('M14 7l7-4v2.5L14 9.5'),
    path('M14 20l7-4v-2.5l-7 4'),
    path('M9.5 17.5L16.5 13.5'),
  ],
  'steel-column': (p) => [
    path('M5 2.5L8.5 2.5L8.5 5L15.5 5L15.5 2.5L19 2.5L19 10L15.5 10L15.5 7.5L8.5 7.5L8.5 10L5 10Z'),
    path('M5 10L5 17.5M8.5 10L8.5 17.5M15.5 10L15.5 17.5M19 10L19 17.5'),
    rect(2.5, 17.5, 19, 4, R(1, p, 2)),
    dot(5.5, 19.5),
    dot(18.5, 19.5),
  ],
  'rebar-bender': (p) => [
    path('M2.5 17L14 17C16 17 17.5 15.5 17.5 13.5L17.5 2.5L21 2.5L21 13.5C21 17.5 18 20.5 14 20.5L2.5 20.5Z'),
    round(14, 13.5, 3.5, p),
    round(6, 14.5, 2.5, p),
    dot(14, 13.5),
  ],
  'rebar-bundle': (p) => [
    round(8.5, 12.5, 2.5, p),
    round(6, 17, 2.5, p),
    round(11, 17, 2.5, p),
    path('M7 10.5L16 3.5C19 5 21 8 21.5 12L12.5 19'),
    path('M11 7.5L16.5 16'),
    path('M13.78 5.22L19.28 13.72'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'articulated-hauler': P(6, ['rattle'], rattle(ALL, [12.06, 19], 0.8)),
  'rock-breaker': P(
    5,
    ['press'],
    press([0, 1, 2], [14.38, 9.59], 1),
    on(3, [7.93, 21.5], pulse(1, { t: 0.35, w: 0.5, s: 0.06 })),
  ),
  'auger-drill': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'post-hole-digger': P(5, ['press'], swing(0, [12, 10], 3), swing(2, [12, 10], 6), swing(3, [12, 10], -6)),
  'rebar-cutter': P(6, ['press'], swing([0, 4], [12, 12], 5), swing([1, 3], [12, 12], -5)),
  'rebar-mesh': P(6, ['pop'], pop(ALL, [12, 12], 0.08)),
  'steel-beam': P(4, ['lift'], lift(ALL, [12, 20], 1)),
  'steel-column': P(5, ['pop'], pop(ALL, [12, 21.5], 0.04)),
  'rebar-bender': P(4, ['press'], swing(0, [14, 13.5], -4)),
  'rebar-bundle': P(6, ['pop'], pop(ALL, [12.5, 11.5], 0.08)),
}
