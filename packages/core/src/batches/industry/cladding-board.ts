// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cladding-board': 'industry',
  'sandwich-panel': 'industry',
  'solar-roof-tile': 'industry',
  'chimney-stack': 'industry',
  'weathervane-finial': 'industry',
  'roof-anchor-point': 'industry',
  'torch-on-burner': 'industry',
  'roofing-hatchet': 'industry',
  'slate-hammer': 'industry',
  'snow-guard': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'cladding-board': (p) => [
    poly(
      [
        [6, 7.5],
        [21.5, 2.5],
        [21.5, 16.5],
        [6, 21.5],
        [3, 21.5],
        [6, 17],
        [3, 17],
        [6, 12.5],
        [3, 12.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M5.51 12.76L21.5 7.5'),
    path('M5.51 17.26L21.5 12'),
    dot(10.5, 9),
    dot(17, 7),
    dot(10.5, 13.5),
    dot(17, 11.5),
  ],
  'sandwich-panel': (p) => [
    path('M2.5 9L7.5 4.5L21.5 4.5L16.5 9Z'),
    rect(2.5, 9, 14, 10.5, R(0.5, p, 5.25)),
    path('M21.5 4.5L21.5 15L16.35 19.35'),
    path('M2.5 11.5L16.5 11.5M2.5 17L16.5 17'),
    path('M2.5 15.5L6 13L9.5 15.5L13 13L16.5 15.5'),
  ],
  'solar-roof-tile': (p) => [
    poly(
      [
        [2.5, 21],
        [6.5, 11],
        [21.5, 11],
        [17.5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M4.5 16L19.5 16M11.5 11L7.5 21M16.5 11L12.5 21'),
    round(7, 5.5, 2, p),
    path('M11.5 5.5L13 5.5M10 3L11 2.5M10 8L11 8.5'),
  ],
  'chimney-stack': (p) => [
    rect(8, 8, 8, 9, R(0.5, p, 4)),
    rect(6.5, 5.5, 11, 2.5, R(0.5, p, 1.25)),
    path('M9.5 5.5L9.5 2.5L11.5 2.5L11.5 5.5M12.5 5.5L12.5 2.5L14.5 2.5L14.5 5.5'),
    path('M8 12.5L16 12.5'),
    pline(
      [
        [2.5, 21.5],
        [8, 17],
        [16, 17],
        [21.5, 21.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'weathervane-finial': (p) => [
    path('M12 17.68L12 3.5'),
    path('M3.5 6.5L20.5 6.5M17.5 3.5L20.5 6.5L17.5 9.5M3.5 3.5L6.5 6.5L3.5 9.5'),
    round(12, 12.5, 2.5, p),
    pline(
      [
        [6.5, 21],
        [12, 17.5],
        [17.5, 21],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'roof-anchor-point': (p) => [
    path('M2.5 21.5L21.5 14.5'),
    poly(
      [
        [3.73, 17.96],
        [11.25, 15.22],
        [12.27, 18.04],
        [4.75, 20.78],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8 16.5L8 14'),
    path('M5 14L11 14C12.5 11 11 7.5 8 7.5S3.5 11 5 14Z'),
    poly(
      [
        [8.49, 8.1],
        [14.62, 2.96],
        [17.51, 6.4],
        [11.38, 11.54],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M16.2 4.84L21 2.5'),
  ],
  'torch-on-burner': (p) => [
    path('M7 13.5C5 13 3 14.5 2.5 18C4 17.5 5 18 5 18S4 19.5 4.5 21.5C7.5 21 10 19 10.5 17Z'),
    path('M7 12L12.5 17.5C12.5 15.5 13 14 14 13L11.5 10.5C10.5 11.5 9 12 7 12Z'),
    path('M12.75 11.75L17.25 7.25'),
    poly(
      [
        [16, 6],
        [19, 3],
        [21, 5],
        [18, 8],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M20 4C22 6.5 21.5 9 19.5 11S17.5 16.5 19.5 21'),
  ],
  'roofing-hatchet': (p) => [
    path('M4.5 3C7 3.8 8.5 4.5 10.5 4.5L19.5 4.5L19.5 9.5L13.5 9.5C11.5 9.5 10.5 11 9 13.5L4.5 13.5C6 10 6 6.5 4.5 3Z'),
    rect(13.5, 9.5, 3.5, 11.5, R(1.5, p, 1.75)),
    dot(16, 7),
  ],
  'slate-hammer': (p) => [
    path('M2.5 7C6.5 5 10 4.8 13 5L18 5L18 3.5L21 3.5L21 10.5L18 10.5L18 9L13 9C10 9.2 6.5 9 2.5 7Z'),
    path('M14 9L14 14'),
    rect(12.5, 14, 3, 7.5, R(1.5, p, 1.5)),
  ],
  'snow-guard': (p) => [
    pline(
      [
        [2.5, 21.5],
        [6, 3.5],
        [18, 3.5],
        [21.5, 21.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M6.5 15.5C6 13 7.5 11.5 9.5 12C10 8.5 14.5 8 15.5 11.5C17.5 11 18 13.5 17.5 15.5'),
    path('M3.66 15.5L20.34 15.5'),
    path('M8.5 15.5L8.5 20.5M15.5 15.5L15.5 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cladding-board': P(7, ['rattle'], rattle(ALL, [12.44, 21.5], 0.8)),
  'sandwich-panel': P(5, ['lift'], lift(0, [12, 9], 1.2)),
  'solar-roof-tile': P(4, ['flicker'], flicker(2, [7, 5.5]), on(3, [7, 5.5], pulse(1, { s: 0.2 }))),
  'chimney-stack': P(5, ['rattle'], rattle([1, 2], [12, 8], 0.9)),
  'weathervane-finial': P(4, ['swing'], swing([0, 1], [12, 6.5], 8)),
  'roof-anchor-point': P(6, ['swing'], swing([4, 5], [9, 9], 10)),
  'torch-on-burner': P(5, ['flicker'], flicker(0, [8, 15.5])),
  'roofing-hatchet': P(3, ['swing'], swing(ALL, [15, 19.5], 14)),
  'slate-hammer': P(3, ['swing'], swing(ALL, [14, 21], 6)),
  'snow-guard': P(4, ['lift'], lift(1, [12.04, 15.5], 0.9)),
}
