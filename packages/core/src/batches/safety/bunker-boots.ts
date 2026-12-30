// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, press, pulse, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bunker-boots': 'safety',
  'turnout-coat': 'safety',
  'fire-door': 'safety',
  'fire-sprinkler': 'safety',
  'smoke-plume': 'safety',
  'heat-camera': 'safety',
  'rescue-basket': 'safety',
  'ambulance-cot': 'safety',
  'resuscitator-bag': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'bunker-boots': (p) => [
    path('M6 5h8v9c0 1.5 5 2 5 5v2H6z'),
    pline(
      [
        [8, 5],
        [8, 2.5],
        [12, 2.5],
        [12, 5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M6 9L14 9'),
    path('M6 12L14 12'),
    path('M6 18L18.82 18'),
  ],
  'turnout-coat': () => [
    path('M9 3L5 5 3 14l4 .8V21h10v-6.2l4-.8-2-9-4-2-3 3z'),
    path('M12 6L12 21'),
    path('M7 16.5L17 16.5'),
    path('M7 14.8L7 9'),
    path('M17 14.8L17 9'),
  ],
  'fire-door': (p) => [
    rect(5, 3, 14, 18, R(1.5, p, 7)),
    path('M3 21L21 21'),
    path(
      'M12 6C12.5 8 15 9 15 11.5A3 3 0 0 1 9 11.5C9 10 9.8 9.2 10.5 8.5C10.5 9.3 11 9.8 11.5 10C11.3 8.5 11.5 7.2 12 6Z',
    ),
    path('M8 17.5L16 17.5'),
  ],
  'fire-sprinkler': () => [
    path('M4 3L20 3'),
    path('M12 3L12 8'),
    path('M12 8C8 8 8 12.5 12 12.5S16 8 12 8Z'),
    path('M8 12.5L16 12.5'),
    path('M8 16L6 20'),
    path('M12 16L12 21'),
    path('M16 16L18 20'),
  ],
  'smoke-plume': (p) => [
    rect(3, 16, 7, 5, R(1, p, 2.5)),
    path(
      'M5 16C5 13 7 12.5 7.5 11.5C6 9 8 6.5 10.5 7C10.5 3.5 15 2.5 17 4.5C20 3.5 22 7.5 19.5 9.5C21 12 17.5 14 15.5 12C14.5 14.5 11.5 14 11 13C9.5 14 8.5 14.5 8.5 16',
    ),
  ],
  'heat-camera': (p) => [
    rect(4, 3.5, 16, 12, R(2.5, p, 6)),
    path(
      'M12 6C12.5 8 15 9 15 10.5A3 2.5 0 0 1 9 10.5C9 9 9.8 8.5 10.5 8C10.5 8.8 11 9.2 11.5 9.3C11.2 8 11.5 7 12 6Z',
    ),
    path('M9 15.5L7.5 21L13.5 21L14.5 15.5'),
  ],
  'rescue-basket': (p) => [
    round(12, 5.5, 1.5, p),
    path('M11.17 6.75L3.73 15.31'),
    path('M12.83 6.75L20.27 15.31'),
    poly(
      [
        [2.5, 15],
        [21.5, 15],
        [19.5, 20.5],
        [4.5, 20.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8.5 15L8.5 20.5'),
    path('M15.5 15L15.5 20.5'),
  ],
  'ambulance-cot': (p) => [
    path('M3 8.5L14 8.5L18.5 4L21 6L15.5 11.5L3 11.5Z'),
    path('M6 11.5L16 16.5'),
    path('M15.75 11.25L6 16.5'),
    round(6, 18.5, 2, p),
    round(16, 18.5, 2, p),
  ],
  'resuscitator-bag': (p) => [
    path('M9 9c1-3 3-4 6-4s5 1 6 4c-1 3-3 4-6 4s-5-1-6-4z'),
    pline(
      [
        [9, 9],
        [6, 9],
        [6, 13],
      ],
      [0, 1.5, 0],
      p,
    ),
    path('M2.5 20C2.5 16 4 13 6 13S9.5 16 9.5 20Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bunker-boots': P(5, ['press'], press(ALL, [12.5, 21], 1)),
  'turnout-coat': P(5, ['swing'], swing(ALL, [12, 3], 5)),
  'fire-door': P(4, ['flicker'], flicker(2, [12, 14.5])),
  'fire-sprinkler': P(7, ['drip'], ...stagger([4, 5, 6], { x: 0, y: 1.5 })),
  'smoke-plume': P(2, ['rise'], lift(1, [12.82, 16], 1)),
  'heat-camera': P(3, ['flicker'], flicker(1, [12, 13])),
  'rescue-basket': P(6, ['swing'], swing(ALL, [12, 5.5], 5)),
  'ambulance-cot': P(5, ['roll'], lift(ALL, [12, 20.5], 1)),
  'resuscitator-bag': P(3, ['press'], press(0, [15, 9], 0.8), on(2, [6, 16.5], pulse(1, { t: 0.3, w: 0.7, y: 0.8 }))),
}
