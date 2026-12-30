// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, rattle, stagger, swing, wave } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'agitator-tank': 'industry',
  'jacketed-vessel': 'industry',
  'spray-dryer': 'industry',
  'cyclone-separator': 'industry',
  'filter-press': 'industry',
  'scrubber-tower': 'industry',
  'pellet-pile': 'industry',
  'powder-scoop': 'industry',
  'sack-barrow': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'agitator-tank': (p) => [
    path('M5 7.5h14V17c0 2.5-3 4-7 4s-7-1.5-7-4z'),
    rect(9.5, 2.5, 5, 3, R(1, p, 1.5)),
    path('M12 5.5L12 16'),
    path('M8.5 16L15.5 16'),
  ],
  'jacketed-vessel': () => [
    path('M7.5 4v12c0 2 2 3 4.5 3s4.5-1 4.5-3V4'),
    path('M5.5 4L18.5 4'),
    path('M7.5 9H5v7c0 3.5 3 5 7 5s7-1.5 7-5V9h-2.5'),
    path('M5 12L2.5 12'),
    path('M19 15L21.5 15'),
  ],
  'spray-dryer': () => [
    path('M5 3.5h14V12l-5.5 7h-3L5 12z'),
    path('M12 3.5L12 7'),
    path('M11 9.5L9 11.5'),
    path('M13 9.5L15 11.5'),
    path('M12 10L12 12.5'),
    path('M12 19L12 21.5'),
  ],
  'cyclone-separator': (p) => [
    poly(
      [
        [9.5, 6],
        [19.5, 6],
        [19.5, 11.5],
        [15.5, 19],
        [13.5, 19],
        [9.5, 11.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(12.5, 2.5, 4, 3.5, R(1, p, 1.75)),
    path('M5 6L10.05 6'),
    path('M5 9.5L9.5 9.5'),
    path('M9.5 11.5L19.5 11.5'),
    path('M14.5 19L14.5 21.5'),
  ],
  'filter-press': (p) => [
    rect(2.5, 4.5, 3, 13, R(1, p, 1.5)),
    rect(18.5, 4.5, 3, 13, R(1, p, 1.5)),
    rect(7.5, 6.5, 9, 9, R(1, p, 4.5)),
    path('M10.5 6.5L10.5 15.5'),
    path('M13.5 6.5L13.5 15.5'),
    path('M4 17.5L4 20M20 17.5L20 20M16.5 11L18.5 11'),
  ],
  'scrubber-tower': () => [
    path('M7 21L7 6C7 4 9 3 11.5 3S16 4 16 6L16 21'),
    path('M4 21L19 21'),
    path('M7 8L16 8'),
    path('M9.5 10.5L8.7 12M11.5 10.5L11.5 12M13.5 10.5L14.3 12'),
    path('M7 14.5L16 18.5M16 14.5L7 18.5'),
    path('M16 19L20.5 19'),
  ],
  'pellet-pile': () => [
    path('M3 20C6.5 17 8 5 12 5s5.5 12 9 15z'),
    path('M10.5 10.5L12.5 9.5'),
    path('M12.8 13.5L14.5 14.8'),
    path('M8.8 15.5L10.8 15.8'),
  ],
  'powder-scoop': () => [
    path('M3 11L15 11L14.2 16.5C13.9 18.2 12.7 19 11.2 19L6.8 19C5.3 19 4.1 18.2 3.8 16.5Z'),
    path('M5 11L8 6.5C8.6 5.7 9.4 5.7 10 6.5L13 11'),
    path('M14.71 13.02L21.5 9'),
  ],
  'sack-barrow': (p) => [
    path('M3.5 3L6 3L8.5 18.5L21 18.5'),
    round(7, 19, 2, p),
    rect(11, 12, 9, 6.5, R(2.5, p, 3.25)),
    rect(10, 5.5, 8, 6.5, R(2.5, p, 3.25)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'agitator-tank': P(4, ['churn'], rattle(1, [12, 4], 0.8), on([2, 3], [12, 16], wave(1, { n: 2, s: -0.3 }))),
  'jacketed-vessel': P(5, ['boil'], rattle(ALL, [12, 21], 0.8)),
  'spray-dryer': P(6, ['spray'], ...stagger([2, 3, 4], { x: 0, y: 1.5 })),
  'cyclone-separator': P(6, ['rattle'], rattle(ALL, [12.25, 21.5], 0.8)),
  'filter-press': P(6, ['squeeze'], press(0, [4, 11], 1)),
  'scrubber-tower': P(6, ['rattle'], rattle(ALL, [12.25, 21], 0.8)),
  'pellet-pile': P(4, ['settle'], press(0, [12, 20], 0.8), lift([1, 2, 3], [11.65, 12.65], 0.8)),
  'powder-scoop': P(3, ['scoop'], swing(ALL, [12.25, 12.45], 12)),
  'sack-barrow': P(4, ['tip'], swing(ALL, [7, 19], -12)),
}
