// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'derma-roller': 'beauty',
  'microneedling-pen': 'beauty',
  'led-face-mask': 'beauty',
  'wood-lamp': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'derma-roller': (p) => [
    rect(3.5, 3, 16, 6.5, R(3, p, 3.25)),
    path('M7.5 3L7.5 9.5'),
    path('M11.5 3L11.5 9.5'),
    path('M15.5 3L15.5 9.5'),
    pline(
      [
        [19.5, 6.2],
        [21, 6.2],
        [21, 12],
        [11.5, 12],
        [11.5, 14.5],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    rect(9.5, 14.5, 4, 7, R(2, p, 2)),
  ],
  'microneedling-pen': (p) => [
    rect(8.5, 2.5, 7, 11.5, R(2.5, p, 3.5)),
    rect(7.5, 14, 9, 3.5, R(1, p, 1.75)),
    path('M9.5 17.5L9.5 21'),
    path('M12 17.5L12 21'),
    path('M14.5 17.5L14.5 21'),
    path('M12 5.5L12 9'),
  ],
  'led-face-mask': (p) => [
    path('M12 3C16 3 18 5.5 18 11C18 17 15 21 12 21S6 17 6 11C6 5.5 8 3 12 3Z'),
    round(9.5, 10.5, 1.5, p),
    round(14.5, 10.5, 1.5, p),
    path('M10.5 16.5L13.5 16.5'),
    path('M2.5 6.5L3.5 7M2.5 11.5L2.5 11.5M2.5 16.5L3.5 16'),
    path('M21.5 6.5L20.5 7M21.5 11.5L21.5 11.5M21.5 16.5L20.5 16'),
  ],
  'wood-lamp': (p) => [
    rect(2.5, 3, 19, 11, R(3, p, 5.5)),
    round(12, 8.5, 3, p),
    path('M5.5 6.5L5.5 10.5'),
    path('M18.5 6.5L18.5 10.5'),
    rect(10, 14, 4, 7.5, R(1.5, p, 2)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'derma-roller': P(6, ['swing'], swing(ALL, [12.25, 12.25], 8)),
  'microneedling-pen': P(6, ['press'], press(ALL, [12, 2.5], 1)),
  'led-face-mask': P(6, ['flicker'], flicker([4, 5], [12, 11.5])),
  'wood-lamp': P(5, ['flicker'], flicker([2, 3], [12, 8.5])),
}
