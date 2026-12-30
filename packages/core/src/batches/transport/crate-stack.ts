// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'crate-stack': 'transport',
  'handheld-scanner': 'transport',
  'shipping-manifest': 'transport',
  'route-map': 'transport',
  'gps-tracker': 'transport',
  'roller-cage': 'transport',
  'bin-shelving': 'transport',
  'conveyor-scanner': 'transport',
  'sorting-arm': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'crate-stack': (p) => [
    rect(7, 3, 10, 9, R(1.5, p, 4.5)),
    rect(2.5, 12, 9.5, 9, R(1.5, p, 4.5)),
    rect(12, 12, 9.5, 9, R(1.5, p, 4.5)),
    path('M7 12L16.56 3.44'),
    path('M2.94 20.56L12 12'),
    path('M11.56 20.56L21.06 12.44'),
  ],
  'handheld-scanner': (p) => [
    poly(
      [
        [2.5, 4.5],
        [16, 4.5],
        [16, 11],
        [11.5, 11],
        [10, 20.5],
        [5, 20.5],
        [6.5, 11],
        [2.5, 11],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M11.03 13.97C13 14.2 14.2 13.2 14.5 11'),
    path('M18.5 5L21 3.7'),
    path('M18.5 7.7L21.5 7.7'),
    path('M18.5 10.5L21 11.8'),
  ],
  'shipping-manifest': (p) => [
    pline(
      [
        [9, 4.5],
        [4.5, 4.5],
        [4.5, 21.5],
        [19.5, 21.5],
        [19.5, 4.5],
        [15, 4.5],
      ],
      [0, 2.5, 2.5, 2.5, 2.5, 0],
      p,
    ),
    rect(9, 2.5, 6, 4, R(1, p, 2)),
    rect(8, 10, 8, 6, R(1, p, 3)),
    path('M12 10L12 12.5'),
    path('M8 18.75L16 18.75'),
  ],
  'route-map': (p) => [
    poly(
      [
        [3, 5.5],
        [9, 3],
        [15, 5.5],
        [21, 3],
        [21, 18.5],
        [15, 21],
        [9, 18.5],
        [3, 21],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7 15C9.5 15.5 9 12.5 11.5 12S14 9 16.65 8.15'),
    dot(7, 15.5),
    dot(17, 8.5),
  ],
  'gps-tracker': (p) => [
    rect(5, 10, 14, 11.5, R(3, p, 5.75)),
    path('M12 19s-3-2.5-3-4.4c0-1.6 1.3-2.6 3-2.6s3 1 3 2.6c0 1.9-3 4.4-3 4.4z'),
    path('M9 7.2c1.7-1.6 4.3-1.6 6 0'),
    path('M6.5 4.5c3-2.7 8-2.7 11 0'),
  ],
  'roller-cage': (p) => [
    rect(4.5, 2.5, 15, 15.5, R(2, p, 7.5)),
    path('M9.5 2.5L9.5 18'),
    path('M14.5 2.5L14.5 18'),
    path('M4.5 10.25L19.5 10.25'),
    round(7.5, 20, 1.5, p),
    round(16.5, 20, 1.5, p),
  ],
  'bin-shelving': () => [
    path('M3 2.5v19M21 2.5v19'),
    path('M3 11L21 11'),
    path('M3 19.5L21 19.5'),
    path('M5.5 5h5.5l-.8 6H6.3zM13 5h5.5l-.8 6h-3.9z'),
    path('M5.5 13.5h5.5l-.8 6H6.3zM13 13.5h5.5l-.8 6h-3.9z'),
  ],
  'conveyor-scanner': (p) => [
    rect(2.5, 16, 19, 5.5, R(2.75, p, 2.75)),
    pline(
      [
        [4.5, 16],
        [4.5, 3],
        [19.5, 3],
        [19.5, 16],
      ],
      [0, 2, 2, 0],
      p,
    ),
    rect(8.5, 10.5, 7, 5.5, R(1, p, 2.75)),
    path('M10.5 3L8.5 7.5'),
    path('M13.5 3L15.5 7.5'),
  ],
  'sorting-arm': (p) => [
    path('M2.5 21L10.5 21'),
    path('M6.5 21L4.5 11.5'),
    round(5, 9.5, 2, p),
    pline(
      [
        [6.41, 8.09],
        [12, 3.5],
        [17, 6.5],
        [17, 9.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [15, 13],
        [15, 9.5],
        [19, 9.5],
        [19, 13],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(13.5, 13, 7, 6, R(1, p, 3)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'crate-stack': P(6, ['rattle'], rattle([0, 3], [12, 12], 0.8)),
  'handheld-scanner': P(5, ['flicker'], ...stagger([2, 3, 4], { x: 1, y: 0 })),
  'shipping-manifest': P(5, ['press'], press(ALL, [12, 21.5], 0.8)),
  'route-map': P(4, ['pop'], pop(3, [17, 8.5], 0.3)),
  'gps-tracker': P(4, ['flicker'], ...stagger([2, 3], { x: 0, y: -1 })),
  'roller-cage': P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'bin-shelving': P(5, ['rattle'], rattle([3, 4], [12, 12.25], 0.8)),
  'conveyor-scanner': P(5, ['flicker'], flicker([3, 4], [12, 3])),
  'sorting-arm': P(6, ['swing'], swing([3, 4, 5], [6.5, 8], 5)),
}
