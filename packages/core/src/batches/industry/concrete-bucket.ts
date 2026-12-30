// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'concrete-bucket': 'industry',
  'boom-lift': 'industry',
  'scissor-lift': 'industry',
  'man-lift': 'industry',
  'material-hoist': 'industry',
  'gin-wheel': 'industry',
  telehandler: 'industry',
  'asphalt-paver': 'industry',
  'asphalt-roller': 'industry',
  'scraper-earthmover': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'concrete-bucket': (p) => [
    path('M11 2.5L11 3.5C13.2 3.5 13.2 7 11 7C10 7 9.5 6.5 9.5 5.8'),
    pline(
      [
        [4.55, 11.11],
        [11, 7],
        [17.45, 11.11],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [4, 11],
        [18, 11],
        [18, 14],
        [13.5, 18.5],
        [8.5, 18.5],
        [4, 14],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(9, 18.5, 4, 3, R(0.5, p, 1.5)),
    path('M16 16L20.5 19.5'),
  ],
  'boom-lift': (p) => [
    rect(3, 13, 13, 3, R(1, p, 1.5)),
    round(5.5, 18.5, 2.5, p),
    round(13.5, 18.5, 2.5, p),
    pline(
      [
        [5, 13],
        [9, 6],
        [16, 7],
      ],
      [0, 1, 0],
      p,
    ),
    rect(16, 4, 5.5, 6, R(1, p, 2.75)),
  ],
  'scissor-lift': (p) => [
    pline(
      [
        [6, 8],
        [6, 3],
        [18, 3],
        [18, 8],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M3.5 8L20.5 8'),
    pline(
      [
        [7, 8],
        [17, 13],
        [7, 18],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [17, 8],
        [7, 13],
        [17, 18],
      ],
      [0, 1, 0],
      p,
    ),
    path('M3.5 18L20.5 18'),
    round(6.5, 20, 1.5, p),
    round(17.5, 20, 1.5, p),
  ],
  'man-lift': (p) => [
    rect(6.5, 2.5, 11, 7.5, R(1, p, 3.75)),
    path('M6.5 6L17.5 6'),
    path('M10.5 10v7M13.5 10v7'),
    rect(5, 17, 14, 2.5, R(1, p, 1.25)),
    round(7.5, 20.5, 1, p),
    round(16.5, 20.5, 1, p),
  ],
  'material-hoist': (p) => [
    path('M3.5 21.5L3.5 2.5M8.5 21.5L8.5 2.5'),
    path('M3.5 5L8.5 9L3.5 13L8.5 17'),
    rect(8.5, 11, 11, 8, R(1, p, 4)),
    path('M14 11L14 19'),
    path('M15 8L15 3M12.5 5.5L15 3L17.5 5.5'),
    path('M3.5 21.5L21.5 21.5'),
  ],
  'gin-wheel': (p) => [
    path('M3 3L21 3'),
    path('M12 3L12 9'),
    round(12, 9, 4, p),
    path('M8 9L8 21'),
    path('M16 9L16 15'),
    poly(
      [
        [13, 15],
        [19, 15],
        [18, 20.5],
        [14, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  telehandler: (p) => [
    poly(
      [
        [2.5, 14.5],
        [2.5, 7.5],
        [7, 7.5],
        [8.5, 14.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [7.5, 10],
        [16.5, 3.5],
        [18.5, 6],
        [9, 13],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [18.5, 5.66],
        [18.5, 11.5],
        [21.5, 11.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M2.79 14.5L20 14.5'),
    round(6, 17.5, 3, p),
    round(16.5, 17.5, 3, p),
  ],
  'asphalt-paver': (p) => [
    pline(
      [
        [2.5, 6],
        [5, 12.5],
        [11, 12.5],
        [11, 6],
      ],
      [0, 1, 1, 0],
      p,
    ),
    poly(
      [
        [11, 13.5],
        [11, 9],
        [16, 9],
        [16, 13.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M13.5 9L13.5 3.5M11 3.5L17 3.5'),
    rect(4, 13.5, 12.5, 4.5, R(2.25, p, 2.25)),
    pline(
      [
        [16, 11],
        [18.5, 15.5],
        [21.5, 15.5],
        [21.5, 18],
        [17.5, 18],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M2.5 20.5L21.5 20.5'),
  ],
  'asphalt-roller': (p) => [
    round(6.5, 17, 4, p),
    round(17.5, 17, 4, p),
    rect(3.5, 10, 17, 3, R(1.5, p, 1.5)),
    path('M8.5 10L8.5 4M15.5 10L15.5 4'),
    path('M6 4L18 4'),
  ],
  'scraper-earthmover': (p) => [
    poly(
      [
        [2.5, 14],
        [2.5, 8.5],
        [5, 8.5],
        [7, 11],
        [7, 14],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M4.95 8.6C7.5 3 14 3 14 11.5'),
    poly(
      [
        [9.5, 11.5],
        [21.5, 11.5],
        [21.5, 14],
        [16.5, 14],
        [12.5, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(5, 17.5, 2.5, p),
    round(19, 17.5, 2.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'concrete-bucket': P(5, ['swing'], swing(ALL, [11, 2.5], 7)),
  'boom-lift': P(5, ['lift'], swing([3, 4], [5, 13], -5)),
  'scissor-lift': P(7, ['lift'], lift([0, 1], [12, 5.5], 1)),
  'man-lift': P(6, ['lift'], lift([0, 1], [12, 6.25], 1.2)),
  'material-hoist': P(6, ['lift'], lift([2, 3], [14, 15], 1.2)),
  'gin-wheel': P(6, ['swing'], swing([4, 5], [16, 9], 6)),
  telehandler: P(6, ['lift'], swing([1, 2], [8, 11.5], -4)),
  'asphalt-paver': P(6, ['press'], rattle([0, 1, 2, 3, 4], [12, 18], 0.8)),
  'asphalt-roller': P(5, ['press'], rattle(ALL, [12, 21], 0.8)),
  'scraper-earthmover': P(5, ['press'], press([1, 2], [13.23, 11.83], 0.8)),
}
