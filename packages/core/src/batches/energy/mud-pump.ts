// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, lift, P, type PoseSpec, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'mud-pump': 'energy',
  'shale-shaker': 'energy',
  'separator-vessel': 'energy',
  'distillation-column': 'energy',
  refinery: 'energy',
  'flare-stack': 'energy',
  'storage-tank': 'energy',
  'spherical-tank': 'energy',
  'horizontal-tank': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'mud-pump': (p) => [
    rect(3, 12.5, 10, 6, R(1.5, p, 3)),
    round(16.5, 14, 4.5, p),
    dot(16.5, 14),
    round(8, 6.5, 3.5, p),
    path('M8 10L8 12.5'),
    path('M5.5 18.5L5.5 21'),
    path('M16.5 18.5L16.5 21'),
    path('M3 21L21 21'),
  ],
  'shale-shaker': (p) => [
    poly(
      [
        [3, 9],
        [21, 12],
        [21, 15],
        [3, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5 4L7 6.5'),
    dot(9, 7),
    dot(13, 6),
    dot(16.5, 8),
    path('M5 12.34L5 20'),
    path('M19 14.68L19 20'),
    path('M3 20L21 20'),
  ],
  'separator-vessel': (p) => [
    rect(2.5, 7, 19, 10, R(5, p, 5)),
    path('M2.5 12.5C3.8 11.7 5.1 11.7 6.4 12.5S9 13.3 10.3 12.5S12.7 11.7 15 12.5'),
    path('M15 10L15 17'),
    path('M7 17L7 20.5'),
    path('M17 17L17 20.5'),
    path('M7 7L7 3.5'),
    path('M17 7L17 3.5'),
  ],
  'distillation-column': (p) => [
    rect(9, 3, 6, 18, R(3, p, 3)),
    path('M9 8L15 8'),
    path('M9 12L15 12'),
    path('M9 16L15 16'),
    path('M15 6h4.5v4'),
    path('M9 18H4.5v3'),
  ],
  refinery: (p) => [
    poly(
      [
        [4.5, 21],
        [4.5, 13],
        [8, 16],
        [8, 13],
        [11.5, 16],
        [11.5, 21],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(14, 8, 3, 13, R(1, p, 1.5)),
    rect(18, 12, 2.5, 9, R(1, p, 1.25)),
    path('M15.5 6c-1.3-.8-1.3-2 0-3.5 1.3 1.5 1.3 2.7 0 3.5z'),
    path('M2.5 21L21.5 21'),
  ],
  'flare-stack': () => [
    path('M10 21L11 12.5'),
    path('M14 21L13 12.5'),
    path('M8.5 12.5L15.5 12.5'),
    path('M12 10C9.8 10 8.5 8.6 8.5 6.8C8.5 5 11 4.5 12.5 3C12.5 5 15.5 5.5 15.5 7.2C15.5 8.8 14 10 12 10Z'),
    path('M6 21L18 21'),
  ],
  'storage-tank': () => [
    path('M4 7.5C4 5.5 7.5 4 12 4s8 1.5 8 3.5V21H4z'),
    path('M4 8L20 8'),
    path('M9 8L9 21'),
    path('M9 12L4 16'),
  ],
  'spherical-tank': (p) => [
    round(12, 10, 7.5, p),
    path('M4.5 10L19.5 10'),
    path('M7 15.5L5.5 21'),
    path('M17 15.5L18.5 21'),
    path('M12 17.5L12 21'),
    path('M3 21L21 21'),
  ],
  'horizontal-tank': (p) => [
    rect(2.5, 7, 19, 9, R(4.5, p, 4.5)),
    path('M8 7L8 16'),
    path('M16 7L16 16'),
    path('M7 16L6 20'),
    path('M17 16L18 20'),
    path('M4 20L20 20'),
    pline(
      [
        [10, 7],
        [10, 4.5],
        [14, 4.5],
        [14, 7],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'mud-pump': P(8, ['pump'], press(3, [8, 6.5], 0.8), swing([1, 2], [16.5, 14], 10)),
  'shale-shaker': P(8, ['shake'], rattle([0, 1, 2, 3, 4], [12, 9.41], 1)),
  'separator-vessel': P(7, ['flow'], flicker(1, [8.75, 12.5])),
  'distillation-column': P(6, ['boil'], ...stagger([1, 2, 3], { x: 0, y: -1 })),
  refinery: P(5, ['flare'], flicker(3, [15.5, 6])),
  'flare-stack': P(5, ['flare'], flicker(3, [12, 10])),
  'storage-tank': P(4, ['fill'], lift(0, [12, 21], 1)),
  'spherical-tank': P(6, ['fill'], lift(1, [12, 10], 1.2)),
  'horizontal-tank': P(7, ['fill'], press(0, [12, 16], 0.8)),
}
