// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'police-helicopter': 'safety',
  'horse-patrol': 'safety',
  'crowd-barrier': 'safety',
  'retractable-belt-barrier': 'safety',
  'bollard-post': 'safety',
  'rumble-strip': 'safety',
  'warning-sign': 'safety',
  'flammable-sign': 'safety',
  'corrosive-sign': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'police-helicopter': (p) => [
    path('M6 10C6 8.5 7.5 7.5 10 7.5L13 7.5C17 7.5 19.5 10 19.5 12.5S17 17 14 17L11 17C8 17 6 13.5 6 10Z'),
    path('M3 4.5L21 4.5'),
    path('M12 4.5L12 7.5'),
    path('M6.12 11.48L2.5 8.5'),
    path('M7 20.5L20 20.5'),
    path('M12.5 17L12.5 20.5'),
    round(13, 12.5, 1.5, p),
  ],
  'horse-patrol': (p) => [
    path('M5 11.5L13 11.5L16 5L18 6.5L21.5 11L20 13L17 11.5L16 16L6.5 16C5 16 4.5 13.5 5 11.5Z'),
    path('M7 16L6 21M15 16L16.5 21M10.5 16L10.5 21'),
    path('M5 11.5C3 12 2.5 14.5 2.5 17'),
    round(9.5, 4, 1.5, p),
    path('M9.5 5.5L9.5 11.5'),
  ],
  'crowd-barrier': (p) => [
    rect(3, 5, 18, 11, R(2, p, 5.5)),
    path('M7.5 5L7.5 16'),
    path('M12 5L12 16'),
    path('M16.5 5L16.5 16'),
    path('M5.5 16L5.5 19M3 19L8 19'),
    path('M18.5 16L18.5 19M16 19L21 19'),
  ],
  'retractable-belt-barrier': (p) => [
    path('M5 6L5 20.5'),
    path('M19 6L19 20.5'),
    path('M2.5 20.5L7.5 20.5'),
    path('M16.5 20.5L21.5 20.5'),
    round(5, 4.5, 1.5, p),
    round(19, 4.5, 1.5, p),
    rect(5, 8, 14, 3.5, 0),
  ],
  'bollard-post': () => [
    path('M8.5 20.5L8.5 7C8.5 2.5 15.5 2.5 15.5 7L15.5 20.5'),
    path('M8.5 9.5L15.5 9.5'),
    path('M8.5 13L15.5 13'),
    path('M5 20.5L19 20.5'),
  ],
  'rumble-strip': (p) => [
    round(12, 9, 6, p),
    round(12, 9, 2, p),
    pline(
      [
        [2.5, 21],
        [2.5, 18.5],
        [6, 18.5],
        [6, 21],
        [9, 21],
        [9, 18.5],
        [12.5, 18.5],
        [12.5, 21],
        [15.5, 21],
        [15.5, 18.5],
        [19, 18.5],
        [19, 21],
        [21.5, 21],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M3 6L3 11'),
    path('M21 6L21 11'),
  ],
  'warning-sign': (p) => [
    poly(
      [
        [12, 3],
        [21, 19],
        [3, 19],
      ],
      [2, 2, 2],
      p,
    ),
    path('M12 9L12 13.5'),
    dot(12, 16.5),
  ],
  'flammable-sign': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 12],
        [12, 21.5],
        [2.5, 12],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path(
      'M12 7C12.5 9 15.5 10.5 15.5 13.5A3.5 3.5 0 0 1 8.5 13.5C8.5 12 9.3 11 10 10.5C10 11.3 10.5 12 11.2 12C11 10 11.5 8.5 12 7Z',
    ),
  ],
  'corrosive-sign': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 12],
        [12, 21.5],
        [2.5, 12],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [8.69, 6.58],
        [14.31, 9.83],
        [12.81, 12.42],
        [7.19, 9.17],
      ],
      [1, 1, 1, 1],
      p,
    ),
    dot(14.5, 12.5),
    path('M7.5 15L12 15C12 17.5 15.5 17.5 15.5 15L16.5 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'police-helicopter': P(7, ['bob'], lift(ALL, [11.75, 12.5], 1)),
  'horse-patrol': P(5, ['bounce'], lift(ALL, [12, 21], 1)),
  'crowd-barrier': P(6, ['rattle'], rattle(ALL, [12, 19], 0.8)),
  'retractable-belt-barrier': P(7, ['stretch'], press(6, [12, 8], 0.8)),
  'bollard-post': P(4, ['lift'], lift(ALL, [12, 20.5], 1)),
  'rumble-strip': P(5, ['rattle'], rattle([0, 1, 3, 4], [12, 9], 1)),
  'warning-sign': P(3, ['rattle'], swing(ALL, [12, 19], 5)),
  'flammable-sign': P(2, ['flicker'], flicker(1, [12, 17])),
  'corrosive-sign': P(4, ['drip'], ...stagger([1, 2], { x: 0, y: 1.5 })),
}
