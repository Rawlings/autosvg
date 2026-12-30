// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  portcullis: 'buildings',
  'moat-bridge': 'buildings',
  'city-wall': 'buildings',
  watchtower: 'buildings',
  palace: 'buildings',
  'manor-house': 'buildings',
  townhouse: 'buildings',
  'row-house': 'buildings',
  chalet: 'buildings',
  bungalow: 'buildings',
}

export const recipes: Record<string, Recipe> = {
  portcullis: (p) => [
    path('M3 21.5V11.5a9 9 0 0 1 18 0v10'),
    path('M3.21 9.5L20.79 9.5M3 14L21 14'),
    path('M8 3.5L8 18.06M12 2.5L12 18.06M16 3.5L16 18.06'),
    pline(
      [
        [6.8, 17],
        [8, 19],
        [9.2, 17],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [10.8, 17],
        [12, 19],
        [13.2, 17],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [14.8, 17],
        [16, 19],
        [17.2, 17],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'moat-bridge': () => [
    path('M3 15V3.5h2.5V6h2V3.5H10V15'),
    path('M5 15v-2.5c0-2 3-2 3 0V15'),
    path('M3 15L21 15'),
    path('M10 7L19 15'),
    path('M3 20c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4.5 0 3 1.5 4.5 0'),
  ],
  'city-wall': () => [
    path('M3 5L7 5L7 8.5L10 8.5L10 5L14 5L14 8.5L17 8.5L17 5L21 5L21 19L3 19Z'),
    path('M9.5 19L9.5 15.5C9.5 12.2 14.5 12.2 14.5 15.5L14.5 19'),
    path('M6 12L6 14.5'),
    path('M18 12L18 14.5'),
  ],
  watchtower: (p) => [
    poly(
      [
        [4.5, 7.5],
        [12, 2.5],
        [19.5, 7.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M7.5 7.5V11M16.5 7.5V11'),
    rect(5.5, 11, 13, 3, 0),
    path('M8 14L6 21.5M16 14l2 7.5'),
    path('M7.3 16.5L17.72 20.44M16.7 16.5L6.28 20.44'),
  ],
  palace: () => [
    path('M3 21V12h18v9'),
    path('M7.5 12c0-3.5 2-5.5 4.5-5.5s4.5 2 4.5 5.5'),
    path('M12 6.5L12 3'),
    path('M10 21v-3c0-2.7 4-2.7 4 0v3'),
    path('M3 12V9.5c0-2 3-2 3 0V12M18 12V9.5c0-2 3-2 3 0V12'),
    path('M3 21L21 21'),
  ],
  'manor-house': (p) => [
    path('M8 21L8 9L12 4L16 9L16 21Z'),
    path('M8 11H3v10h18V11h-5'),
    path('M10.5 21v-3.5c0-2 3-2 3 0V21'),
    round(12, 11, 1.5, p),
    path('M5.5 14.5v3M18.5 14.5v3'),
  ],
  townhouse: () => [
    path('M6 21L6 7L12 3L18 7L18 21Z'),
    path('M9.5 9v2.5M14.5 9v2.5M9.5 14v2M14.5 14v2'),
    path('M10.5 21v-2.5h3V21'),
    path('M3 21L21 21'),
  ],
  'row-house': () => [
    path('M2.5 19L2.5 8.5L5.67 5L8.83 8.5L12 5L15.17 8.5L18.33 5L21.5 8.5L21.5 19Z'),
    path('M8.83 8.5L8.83 19M15.17 8.5L15.17 19'),
    path('M4.5 19L4.5 15L6.8 15L6.8 19M10.85 19L10.85 15L13.15 15L13.15 19M17.2 19L17.2 15L19.5 15L19.5 19'),
    path('M5.67 9.5L5.67 11M12 9.5L12 11M18.33 9.5L18.33 11'),
  ],
  chalet: () => [
    path('M2.5 11L12 3.5l9.5 7.5'),
    path('M5 9v12h14V9'),
    path('M3.5 13.5h17M3.5 16.5h17'),
    path('M8.5 13.5v3M12 13.5v3M15.5 13.5v3'),
    path('M12 7.5L12 9.5'),
  ],
  bungalow: (p) => [
    poly(
      [
        [2.5, 12],
        [7.5, 6],
        [16.5, 6],
        [21.5, 12],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M4.5 12v7.5h15V12'),
    path('M10.5 19.5v-4.5h3v4.5'),
    path('M7 15h1.5M15.5 15H17'),
    path('M15 6L15 3.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  portcullis: P(6, ['drop'], press([2, 3, 4, 5], [12, 2.5], 1.2)),
  'moat-bridge': P(5, ['lower'], swing([2, 3], [10, 15], -5)),
  'city-wall': P(4, ['guard'], pop(1, [12, 19], 0.12)),
  watchtower: P(5, ['watch'], pop(0, [12, 7.5], 0.12)),
  palace: P(6, ['crown'], lift(2, [12, 6.5], 1)),
  'manor-house': P(5, ['welcome'], pop(3, [12, 11], 0.2)),
  townhouse: P(4, ['knock'], press(2, [12, 21], 1)),
  'row-house': P(4, ['line-up'], pop(3, [12, 10.25], 0.25)),
  chalet: P(5, ['settle'], press(0, [12, 3.5], 1)),
  bungalow: P(5, ['puff'], lift(4, [15, 6], 1)),
}
