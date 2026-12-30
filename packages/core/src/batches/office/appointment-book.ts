// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'appointment-book': 'office',
  'reception-desk': 'office',
  'gown-hook': 'office',
  'salon-mirror': 'office',
  'styling-station': 'office',
}

export const recipes: Record<string, Recipe> = {
  'appointment-book': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    path('M8 2.5L8 21.5'),
    round(14, 10.5, 3.5, p),
    pline(
      [
        [14, 8.5],
        [14, 10.5],
        [15.5, 10.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'reception-desk': (p) => [
    round(12, 6, 3, p),
    path('M7 13c0-5 10-5 10 0'),
    rect(2.5, 13, 19, 3, R(1, p, 1.5)),
    path('M4.5 16v5.5h15V16'),
  ],
  'gown-hook': () => [
    path('M12 6L12 4.5C12 2 15.5 2 15.5 4.5'),
    path('M9 6h6l2.5 2 2 7-2.5.5-.5-2v8h-9v-8l-.5 2-2.5-.5 2-7z'),
    path('M9 6l3 5.5 3-5.5'),
    path('M7.5 16h9'),
  ],
  'salon-mirror': () => [
    path('M6.5 14.5V8c0-3.5 2.5-5.5 5.5-5.5s5.5 2 5.5 5.5v6.5z'),
    path('M10 9l2.5-2.5M11 11.5l3.5-3.5'),
    path('M3 17.5L21 17.5'),
    path('M6 17.5v4M18 17.5v4'),
  ],
  'styling-station': (p) => [
    rect(2.5, 2.5, 7.5, 13, R(3.5, p, 3.75)),
    path('M2.5 19L10 19'),
    poly(
      [
        [18, 6],
        [21, 6],
        [21, 16.5],
        [12.5, 16.5],
        [12.5, 13],
        [18, 13],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M17 16.5L17 21'),
    path('M13.5 21L20.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'appointment-book': P(4, ['press'], press(ALL, [12, 12], 0.8)),
  'reception-desk': P(4, ['press'], press([0, 1], [12, 13], 0.8)),
  'gown-hook': P(4, ['swing'], swing(ALL, [12, 2.63], 6)),
  'salon-mirror': P(4, ['press'], press(1, [12.25, 9], 0.8)),
  'styling-station': P(5, ['swing'], swing([2, 3], [17, 21], 6)),
}
