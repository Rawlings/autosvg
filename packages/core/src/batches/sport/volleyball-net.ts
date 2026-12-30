// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, press, pulse, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'volleyball-net': 'sport',
  'tennis-net': 'sport',
  'table-tennis-table': 'sport',
  'billiard-table': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'volleyball-net': () => [
    path('M3 4L3 20'),
    path('M21 4L21 20'),
    rect(3, 4, 18, 8, 0),
    path('M3 8L21 8'),
    path('M9 4L9 12'),
    path('M15 4L15 12'),
  ],
  'tennis-net': () => [
    path('M3 6L3 19'),
    path('M21 6L21 19'),
    path('M3 8c6 3 12 3 18 0'),
    path('M3 17L21 17'),
    path('M12 10.3L12 17'),
    path('M7.5 9.69L7.5 17'),
    path('M16.5 9.69L16.5 17'),
  ],
  'table-tennis-table': (p) => [
    poly(
      [
        [6.5, 8],
        [17.5, 8],
        [21, 17],
        [3, 17],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(3, 10.5, 18, 3, 0),
    path('M5 17L5 21'),
    path('M19 17L19 21'),
    round(15, 4, 1.5, p),
  ],
  'billiard-table': (p) => [
    rect(2.5, 5, 19, 14, R(2.5, p, 7)),
    path(
      'M2.5 9C4.7 9 6.5 7.2 6.5 5M17.5 5C17.5 7.2 19.3 9 21.5 9M21.5 15C19.3 15 17.5 16.8 17.5 19M6.5 19C6.5 16.8 4.7 15 2.5 15',
    ),
    round(7.5, 12, 1.5, p),
    round(12.5, 12, 1.5, p),
    round(17, 12, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'volleyball-net': P(6, ['shake'], swing([1, 3, 4, 5], [12, 4], 3)),
  'tennis-net': P(7, ['shake'], press(2, [12, 9.13], 1)),
  'table-tennis-table': P(5, ['bounce'], lift(4, [15, 4], 1.5)),
  'billiard-table': P(
    5,
    ['break'],
    on(3, [12.5, 12], pulse(1, { t: 0, w: 0.6, x: 1.2 })),
    on(4, [17, 12], pulse(1, { t: 0.3, w: 0.6, x: 1, y: -1 })),
  ),
}
