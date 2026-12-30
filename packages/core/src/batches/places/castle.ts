// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  castle: 'places',
  pyramid: 'places',
  temple: 'places',
  pagoda: 'places',
  mosque: 'places',
  church: 'places',
  synagogue: 'places',
  statue: 'places',
  obelisk: 'places',
  skyscraper: 'places',
}

export const recipes: Record<string, Recipe> = {
  castle: (p) => [
    pline(
      [
        [3, 21],
        [3, 3.5],
        [7, 3.5],
        [7, 9],
        [9.5, 9],
        [9.5, 7],
        [14.5, 7],
        [14.5, 9],
        [17, 9],
        [17, 3.5],
        [21, 3.5],
        [21, 21],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M3 21L21 21'),
    path('M9.5 21L9.5 17A2.5 2.5 0 0 1 14.5 17L14.5 21'),
  ],
  pyramid: (p) => [
    poly(
      [
        [10, 3],
        [2.5, 18],
        [14, 20],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [9.89, 3.96],
        [21.5, 16],
        [13.71, 19.72],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  temple: (p) => [
    poly(
      [
        [3, 8],
        [12, 3],
        [21, 8],
      ],
      [1, 1, 1],
      p,
    ),
    path('M6 11L6 17'),
    path('M10 11L10 17'),
    path('M14 11L14 17'),
    path('M18 11L18 17'),
    path('M3 21L21 21'),
  ],
  pagoda: () => [
    path('M12 2.5L12 5'),
    path('M6 9c3 0 5-2 6-4 1 2 3 4 6 4z'),
    path('M3.5 15C7 15 8 13.5 9 12L15 12C16 13.5 17 15 20.5 15Z'),
    path('M7 9L7 12'),
    path('M6.5 15L6.5 21'),
    path('M17.5 15L17.5 21'),
  ],
  mosque: (p) => [
    path('M8 13C6 9 10 8.5 12 5.5C14 8.5 18 9 16 13Z'),
    path('M8 13L8 21L16 21L16 13'),
    path('M12 3L12 5.5'),
    rect(3, 8, 2, 13, R(1, p, 1)),
    rect(19, 8, 2, 13, R(1, p, 1)),
    path('M10.5 21L10.5 18.5A1.5 1.5 0 0 1 13.5 18.5L13.5 21'),
  ],
  church: (p) => [
    path('M12 2.5L12 8.28'),
    path('M10 4.5L14 4.5'),
    pline(
      [
        [7, 21],
        [7, 12],
        [12, 8],
        [17, 12],
        [17, 21],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    pline(
      [
        [7, 14],
        [3, 16.5],
        [3, 21],
        [21, 21],
        [21, 16.5],
        [17, 14],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    path('M10 21L10 17.5A2 2 0 0 1 14 17.5L14 21'),
  ],
  synagogue: (p) => [
    path('M5 21V10a7 7 0 0 1 14 0v11z'),
    poly(
      [
        [12, 7.5],
        [14.6, 12],
        [9.4, 12],
      ],
      [0.3, 0.3, 0.3],
      p,
    ),
    poly(
      [
        [12, 13.5],
        [9.4, 9],
        [14.6, 9],
      ],
      [0.3, 0.3, 0.3],
      p,
    ),
    path('M9.5 21L9.5 19A2.5 2.5 0 0 1 14.5 19L14.5 21'),
  ],
  statue: (p) => [
    path('M12 2.5C14.2 2.5 15.6 4.1 15.6 6.4S14.1 10.6 12 10.6S8.4 8.7 8.4 6.4S9.8 2.5 12 2.5Z'),
    path('M10 10.02L10 11.5C7.3 11.8 5.5 13.3 5.5 16L18.5 16C18.5 13.3 16.7 11.8 14 11.5L14 10.02'),
    pline(
      [
        [8.5, 16],
        [8.5, 18.5],
        [5.5, 18.5],
        [5.5, 21.5],
        [18.5, 21.5],
        [18.5, 18.5],
        [15.5, 18.5],
        [15.5, 16],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
  ],
  obelisk: (p) => [
    poly(
      [
        [12, 2.5],
        [14, 5.5],
        [15, 18],
        [9, 18],
        [10, 5.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(6, 18, 12, 3, R(1, p, 1.5)),
    path('M10 5.5L14 5.5'),
  ],
  skyscraper: (p) => [
    path('M12 2.5L12 6'),
    pline(
      [
        [8, 21],
        [8, 9],
        [10, 9],
        [10, 6],
        [14, 6],
        [14, 9],
        [16, 9],
        [16, 21],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [4, 21],
        [4, 13],
        [8, 13],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [20, 21],
        [20, 13],
        [16, 13],
      ],
      [0, 1, 0],
      p,
    ),
    path('M2.5 21L21.5 21'),
    path('M12 10L12 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  castle: P(3, ['press'], press(ALL, [12, 21], 1)),
  pyramid: P(2, ['pop'], pop(ALL, [11.95, 19.88], 0.08)),
  temple: P(6, ['press'], press(0, [12, 5.57], 1)),
  pagoda: P(6, ['bounce'], lift(ALL, [12, 21], 1)),
  mosque: P(6, ['pop'], pop(0, [12, 13], 0.08)),
  church: P(5, ['swing'], swing([0, 1], [12, 8], 8)),
  synagogue: P(4, ['pop'], pop([1, 2], [12, 10.5], 0.15)),
  statue: P(3, ['press'], press(ALL, [12, 21.5], 1)),
  obelisk: P(3, ['press'], press(ALL, [12, 21], 1)),
  skyscraper: P(6, ['pop'], pop(ALL, [12, 21], 0.08)),
}
