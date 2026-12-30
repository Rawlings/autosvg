// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  sawhorse: 'tools',
  workbench: 'tools',
  'tool-belt': 'tools',
  'nail-pouch': 'tools',
  pincers: 'tools',
  'claw-hammer': 'tools',
  'wooden-mallet': 'tools',
  drawknife: 'tools',
  adze: 'tools',
  froe: 'tools',
}

export const recipes: Record<string, Recipe> = {
  sawhorse: (p) => [
    rect(2.5, 4.5, 19, 3.5, R(1, p, 1.75)),
    path('M6.5 8L3.5 19.5'),
    path('M6.5 8L9.5 19.5'),
    path('M17.5 8L14.5 19.5'),
    path('M17.5 8L20.5 19.5'),
  ],
  workbench: (p) => [
    rect(2.5, 8, 19, 3.5, R(0.5, p, 1.75)),
    path('M5 11.5L5 21'),
    path('M19 11.5L19 21'),
    path('M5 17L19 17'),
    poly(
      [
        [11, 8],
        [11, 4.5],
        [18, 4.5],
        [18, 8],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3 3.5L8 3.5L8 8'),
  ],
  'tool-belt': (p) => [
    rect(2.5, 7.5, 19, 3.5, R(1, p, 1.75)),
    rect(10, 6.5, 4, 5.5, R(0.5, p, 2)),
    poly(
      [
        [3.5, 11],
        [10, 11],
        [9, 19],
        [4.5, 19],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [14, 11],
        [20.5, 11],
        [19.5, 21],
        [15, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6.5 7.5L6.5 3.5'),
    path('M17.5 7.5L17.5 3'),
  ],
  'nail-pouch': (p) => [
    poly(
      [
        [4.5, 10.5],
        [19.5, 10.5],
        [18, 21.5],
        [6, 21.5],
      ],
      [3, 3, 3, 3],
      p,
    ),
    path('M4.93 13.5L19.07 13.5'),
    path('M8 10.5L7 3.5'),
    path('M5.5 3.5L8.5 3.5'),
    path('M12 10.5L12 5'),
    path('M10.5 5L13.5 5'),
    path('M16 10.5L17 3.5'),
  ],
  pincers: (p) => [
    path('M11 3.5C7.5 3.5 5.5 5.5 6 8C6.5 10.5 10.5 10.2 12 13L16.5 21.5'),
    path('M13 3.5C16.5 3.5 18.5 5.5 18 8C17.5 10.5 13.5 10.2 12 13L7.5 21.5'),
    path('M11 3.5L11 6'),
    path('M13 3.5L13 6'),
    round(12, 13, 1.5, p),
  ],
  'claw-hammer': (p) => [
    path('M3 3.5L14 3.5C17.5 3.5 20 6 21 10.5C19 9 17 8.5 14 8.5L3 8.5Z'),
    rect(9, 8.5, 3.5, 13, R(1.5, p, 1.75)),
  ],
  'wooden-mallet': (p) => [
    poly(
      [
        [3.5, 3.5],
        [20.5, 3.5],
        [19, 12],
        [5, 12],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [10.5, 12],
        [13.5, 12],
        [14, 21.5],
        [10, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  drawknife: (p) => [
    poly(
      [
        [3, 4],
        [21, 4],
        [19, 8.5],
        [5, 8.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6 8.5L6 11.5'),
    path('M18 8.5L18 11.5'),
    rect(4.5, 11.5, 3.5, 9, R(1.75, p, 1.75)),
    rect(16.5, 11.5, 3.5, 9, R(1.75, p, 1.75)),
  ],
  adze: (p) => [
    path('M13.5 3.5C8 3.5 4 6.5 3 12.5L6.5 13C7.5 9.5 10 8 13.5 8Z'),
    rect(13.5, 3, 4, 18.5, R(1.5, p, 2)),
    rect(17.5, 3.5, 3, 4.5, R(0.5, p, 1.5)),
  ],
  froe: (p) => [
    poly(
      [
        [2.5, 14.5],
        [16, 14.5],
        [16, 19],
        [3.5, 19],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(15.5, 13.5, 5.5, 6.5, R(2, p, 2.75)),
    rect(16.5, 3, 4, 10.5, R(2, p, 2)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  sawhorse: P(5, ['rattle'], rattle(ALL, [12, 19.5], 0.8)),
  workbench: P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'tool-belt': P(6, ['swing'], swing(ALL, [12, 3], 5)),
  'nail-pouch': P(7, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  pincers: P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'claw-hammer': P(2, ['swing'], swing(ALL, [12, 21.5], 8)),
  'wooden-mallet': P(2, ['swing'], swing(ALL, [12, 21.5], 8)),
  drawknife: P(
    5,
    ['slide'],
    on(ALL, [12, 12.25], pulse(1, { t: 0, w: 0.6, y: 1 }), pulse(1, { t: 0.5, w: 0.5, y: -0.8 })),
  ),
  adze: P(3, ['swing'], swing(ALL, [11.75, 21.5], 8)),
  froe: P(3, ['press'], press(ALL, [11.87, 20], 1)),
}
