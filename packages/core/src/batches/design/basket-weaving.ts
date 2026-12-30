// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'basket-weaving': 'design',
  'paper-mache-mask': 'design',
  'origami-bird': 'design',
  'tie-dye-shirt': 'design',
  'stained-glass-panel': 'design',
  'lapidary-wheel': 'design',
}

export const recipes: Record<string, Recipe> = {
  'basket-weaving': (p) => [
    path('M3 11.5L21 11.5'),
    pline(
      [
        [4.5, 11.5],
        [6.5, 21],
        [17.5, 21],
        [19.5, 11.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M8 11.5L8 3.5'),
    path('M12 11.5L12 3'),
    path('M16 11.5L16 3.5'),
    path('M5.5 16.5C7.1 14.7 8.7 14.7 10.3 16.5S13.5 18.3 15.1 16.5S17.5 14.9 18.5 16'),
  ],
  'paper-mache-mask': (p) => [
    path('M12 3C16.5 3 20 4.5 20 6.5C20 15 16.5 21 12 21S4 15 4 6.5C4 4.5 7.5 3 12 3Z'),
    path('M7 10.5Q9 8.5 10.5 10.5Q8.8 12.3 7 10.5Z'),
    path('M13.5 10.5Q15 8.5 17 10.5Q15.3 12.3 13.5 10.5Z'),
    path('M9.5 16Q12 17.5 14.5 16'),
    poly(
      [
        [14.15, 3.2],
        [19.35, 6.2],
        [17.85, 8.8],
        [12.65, 5.8],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'origami-bird': () => [
    path('M2.5 9L6 7L9 13L12.5 3.5L15 13L21.5 6L17 16.5L12 20L7.5 16.5L5 9.5Z'),
    path('M9 13L12 20L15 13'),
    path('M9 13L15 13'),
  ],
  'tie-dye-shirt': (p) => [
    poly(
      [
        [8.5, 3.5],
        [2.5, 7],
        [4.5, 11.5],
        [6.5, 10.5],
        [6.5, 20.5],
        [17.5, 20.5],
        [17.5, 10.5],
        [19.5, 11.5],
        [21.5, 7],
        [15.5, 3.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M9.5 3.5A2.5 2.5 0 0 0 14.5 3.5'),
    path('M12 13.5A0.75 0.75 0 0 1 13.5 13.5A1.75 1.75 0 0 1 10 13.5A2.5 2.5 0 0 1 15 13.5A3.25 3.25 0 0 1 9.2 15.5'),
  ],
  'stained-glass-panel': (p) => [
    path('M4.5 21L4.5 10A7.5 7.5 0 0 1 19.5 10L19.5 21Z'),
    round(12, 10.5, 3, p),
    path('M12 2.5L12 7.5'),
    path('M4.5 10.5L9 10.5'),
    path('M15 10.5L19.5 10.5'),
    path('M12 13.5L12 21'),
    path('M4.5 16.5L19.5 16.5'),
  ],
  'lapidary-wheel': (p) => [
    round(8.5, 10, 6, p),
    round(8.5, 10, 1.5, p),
    path('M5.5 15.2L4.5 20.5'),
    path('M11.5 15.2L12.5 20.5'),
    path('M2.5 20.5L14.5 20.5'),
    path('M16.5 6.5L20 6.5L21.5 9L18.25 13.5L14.5 10Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'basket-weaving': P(6, ['weave'], swing([2, 3, 4], [12, 11.5], 5)),
  'paper-mache-mask': P(5, ['sway'], swing(ALL, [12, 3], 6)),
  'origami-bird': P(3, ['flap'], swing(ALL, [12, 20], 6)),
  'tie-dye-shirt': P(3, ['twist'], swing(2, [12, 13.5], 30)),
  'stained-glass-panel': P(7, ['glint'], pop(1, [12, 10.5], 0.15)),
  'lapidary-wheel': P(6, ['spin'], swing(0, [8.5, 10], 30)),
}
