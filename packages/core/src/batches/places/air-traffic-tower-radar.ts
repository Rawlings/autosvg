// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'air-traffic-tower-radar': 'places',
  'aircraft-hangar': 'places',
  'seat-back-screen': 'places',
  'boarding-stairs-truck': 'places',
}

export const recipes: Record<string, Recipe> = {
  'air-traffic-tower-radar': (p) => [
    poly(
      [
        [5, 9.5],
        [19, 9.5],
        [16.5, 14],
        [7.5, 14],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.5 14L9 21M14.5 14L15 21'),
    path('M5.5 21L18.5 21'),
    path('M12 9.5L12 6'),
    path('M6.5 3C8 7 16 7 17.5 3'),
  ],
  'aircraft-hangar': (p) => [
    pline(
      [
        [2.5, 21],
        [2.5, 8.5],
        [12, 3],
        [21.5, 8.5],
        [21.5, 21],
      ],
      [0, 2, 2, 2, 0],
      p,
    ),
    path(
      'M12 9C12.8 9 13.2 9.8 13.2 11L13.2 13L18 15.8L18 17.5L13.2 16.2L13.2 18.5L15 19.7L15 21L12 20.3L9 21L9 19.7L10.8 18.5L10.8 16.2L6 17.5L6 15.8L10.8 13L10.8 11C10.8 9.8 11.2 9 12 9Z',
    ),
  ],
  'seat-back-screen': (p) => [
    rect(4.5, 2.5, 15, 19, R(3, p, 7.5)),
    rect(7, 7.5, 10, 7, R(1, p, 3.5)),
    poly(
      [
        [11, 9.5],
        [13.5, 11],
        [11, 12.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M9 5L15 5'),
    path('M8.5 18L15.5 18'),
  ],
  'boarding-stairs-truck': (p) => [
    path('M2.5 14L2.5 13L6.5 13L6.5 10L10.5 10L10.5 7L14.5 7L14.5 4L21.5 4'),
    path('M2.5 17L21.5 17'),
    pline(
      [
        [14.5, 17],
        [14.5, 11],
        [19, 11],
        [21.5, 14],
        [21.5, 17],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    path('M10.5 10L10.5 17'),
    round(6.5, 19, 2, p),
    round(18, 19, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'air-traffic-tower-radar': P(5, ['sweep'], swing(4, [12, 6], 10), swing(3, [12, 9.5], 3)),
  'aircraft-hangar': P(2, ['taxi'], lift(1, [12, 15], 1)),
  'seat-back-screen': P(5, ['play'], pop(2, [12.02, 11], 0.25)),
  'boarding-stairs-truck': P(6, ['drive'], rattle(ALL, [12, 21], 0.8)),
}
