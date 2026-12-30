// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'grain-cart': 'agriculture',
  'grain-trailer': 'agriculture',
  'forage-harvester': 'agriculture',
  'grape-harvester': 'agriculture',
  'walking-tractor': 'agriculture',
  'rotary-tiller': 'agriculture',
  'hay-rake': 'agriculture',
}

export const recipes: Record<string, Recipe> = {
  'grain-cart': (p) => [
    poly(
      [
        [3.5, 9],
        [18.5, 9],
        [14.5, 14.5],
        [7.5, 14.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(11, 18, 3.5, p),
    dot(11, 18),
    pline(
      [
        [7.51, 17.75],
        [2.5, 17.75],
        [2.5, 15.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    poly(
      [
        [14, 9],
        [18, 3.5],
        [21.5, 3.5],
        [21.5, 7.5],
        [19.5, 7.5],
        [19.5, 6],
        [17, 9],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'grain-trailer': (p) => [
    rect(5.5, 7, 16, 8, R(1.5, p, 4)),
    path('M7.5 7C9.5 3 17.5 3 19.5 7'),
    round(10, 17.5, 2.5, p),
    round(17, 17.5, 2.5, p),
    path('M5.5 12L2.5 15'),
  ],
  'forage-harvester': (p) => [
    path('M10 14.5L10 9L15 9L16 12.5L21.5 12.5L21.5 16.5'),
    round(12, 18, 3, p),
    round(19.5, 19, 2, p),
    poly(
      [
        [2.5, 21],
        [2.5, 18.5],
        [7, 15.5],
        [7, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M18 12.5L18 7.5C18 3 13 1.5 8 4.5'),
    path('M6 6.5L5 7.5M5.5 10.5L4.5 11M3 9.5L2.5 11'),
  ],
  'grape-harvester': (p) => [
    poly(
      [
        [3, 16],
        [3, 4],
        [21, 4],
        [21, 16],
        [16.5, 16],
        [16.5, 8.5],
        [7.5, 8.5],
        [7.5, 16],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(5.5, 18.5, 2.5, p),
    round(19, 18.5, 2.5, p),
    path(
      'M9.5 12.5a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0-2.5 0zM12 12.5a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0-2.5 0zM10.75 15a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0-2.5 0z',
    ),
    path('M12 16.25L12 21'),
  ],
  'walking-tractor': (p) => [
    round(8.5, 16.5, 4, p),
    path(
      'M8.25 12.51L8.25 11M8.25 20.25L8.25 20.49M4.25 16.25L2.75 16.25M12.25 16.25L13.5 16.25M5.45 19.05L4.45 20.05M11.05 19.05L12.05 20.05M5.45 13.45L4.45 12.45',
    ),
    rect(4, 6, 9, 5, R(1, p, 2.5)),
    path('M7 6V3h2.5'),
    pline(
      [
        [13, 8.5],
        [17, 8],
        [19.5, 4],
        [21.5, 4],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M14.5 13.5C17.5 13.5 19 16.5 17 21M18 13.5C21.5 14 22.5 17.5 20.5 21'),
  ],
  'rotary-tiller': (p) => [
    path('M2.5 13.5C2.5 7.5 6 4 12 4s9.5 3.5 9.5 9.5'),
    round(12, 13.5, 1.5, p),
    pline(
      [
        [12, 15],
        [12, 20.5],
        [15, 20.5],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [10.7, 12.75],
        [6, 10],
        [4.5, 12.6],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [13.3, 12.75],
        [18, 10],
        [16.5, 7.4],
      ],
      [0, 2, 0],
      p,
    ),
    path('M4.5 19h.01zM7 21h.01zM19 18.5h.01z'),
  ],
  'hay-rake': () => [
    path('M6.5 14L4 9L17 3L19.5 8'),
    path('M8.3 7L10.8 12'),
    path('M12.7 5L15.2 10'),
    path('M10.5 6L18.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'grain-cart': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'grain-trailer': P(5, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'forage-harvester': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'grape-harvester': P(5, ['rattle'], rattle(ALL, [12.25, 21], 0.8)),
  'walking-tractor': P(6, ['rattle'], rattle(ALL, [12.13, 21], 0.8)),
  'rotary-tiller': P(6, ['rattle'], rattle([1, 2, 3, 4], [10.89, 13.95], 0.8)),
  'hay-rake': P(4, ['swing'], swing(ALL, [18.5, 21], 6)),
}
