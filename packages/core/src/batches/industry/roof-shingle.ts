// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'roof-shingle': 'industry',
  'corrugated-sheet': 'industry',
  'drywall-panel': 'industry',
  'plywood-sheet': 'industry',
  'insulation-roll': 'industry',
  'insulation-batt': 'industry',
  'cement-bag': 'industry',
  'mortar-tub': 'industry',
  'sand-pile': 'industry',
  'gravel-pile': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'roof-shingle': (p) => [
    poly(
      [
        [3, 3.5],
        [21, 3.5],
        [21, 20.5],
        [16.5, 20.5],
        [16.5, 15.5],
        [14.5, 15.5],
        [14.5, 20.5],
        [9.5, 20.5],
        [9.5, 15.5],
        [7.5, 15.5],
        [7.5, 20.5],
        [3, 20.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M3 11L21 11'),
    path('M12 6L12 11'),
  ],
  'corrugated-sheet': () => [
    path(
      'M3 6c1.5-2.5 3-2.5 4.5 0s3 2.5 4.5 0 3-2.5 4.5 0 3 2.5 4.5 0v12c-1.5 2.5-3 2.5-4.5 0s-3-2.5-4.5 0-3 2.5-4.5 0-3-2.5-4.5 0z',
    ),
    path('M7.5 6L7.5 18'),
    path('M12 6L12 18'),
    path('M16.5 6L16.5 18'),
  ],
  'drywall-panel': () => [
    path('M3 21.5L9 3.5L20.5 3.5L16.5 15.5L13.5 17L14.5 21.5Z'),
    path('M20.5 3.5L20.5 21.5L3 21.5'),
    dot(10.5, 7),
    dot(16, 7),
    dot(7, 17.5),
    dot(11, 17.5),
  ],
  'plywood-sheet': () => [
    path('M9 3.5L21.5 3.5L15 11L2.5 11Z'),
    path('M2.5 11L2.5 20.5L15 20.5L21.5 13L21.5 3.5'),
    path('M15 11L15 20.5'),
    path('M2.5 14L15 14L21.5 6.5'),
    path('M2.5 17L15 17L21.5 9.5'),
  ],
  'insulation-roll': (p) => [
    round(10, 12, 7.5, p),
    path(
      'M9.5 12C9.5 11.2 10.2 10.5 11 10.5S12.5 11.2 12.5 12C12.5 13.7 11.2 15 9.5 15S6.5 13.7 6.5 12C6.5 9.5 8.5 7.5 11 7.5',
    ),
    path('M10 19.5L21.5 19.5L21.5 15C20 16.5 18.5 16.5 16.9 15'),
  ],
  'insulation-batt': (p) => [
    rect(2.5, 9, 14, 10.5, R(1, p, 5.25)),
    path('M2.79 9.29L7.5 4.5L21.5 4.5L16.21 9.29'),
    path('M21.5 4.5L21.5 15L16.21 19.21'),
    path(
      'M5 12.5C6.2 11.2 7.3 11.2 8.5 12.5S10.8 13.8 12 12.5S13.5 11.5 14 12M5 16C6.2 14.7 7.3 14.7 8.5 16S10.8 17.3 12 16S13.5 15 14 15.5',
    ),
  ],
  'cement-bag': (p) => [
    path('M6 3L18 3L17 6.5C19 10.5 19.5 15.5 18.5 21L5.5 21C4.5 15.5 5 10.5 7 6.5Z'),
    path('M7 6.5L17 6.5'),
    rect(9, 11, 6, 5.5, R(1, p, 2.75)),
  ],
  'mortar-tub': (p) => [
    path('M2.5 9.5L21.5 9.5'),
    poly(
      [
        [3.5, 9.5],
        [20.5, 9.5],
        [18, 18.5],
        [6, 18.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M5.5 9.5C7 7 8 6 10 6.5C11.5 5 13.5 5 15 6.5C17 6.5 18 8 18.5 9.5'),
  ],
  'sand-pile': () => [
    path('M2.5 19C7 17.5 9 5.5 12 5.5S17 17.5 21.5 19Z'),
    dot(12, 10.5),
    dot(10, 14.5),
    dot(14.5, 15),
  ],
  'gravel-pile': (p) => [
    poly(
      [
        [2.5, 19],
        [6, 12],
        [9, 11],
        [10.5, 6],
        [14, 5],
        [16.5, 10],
        [19, 12],
        [21.5, 19],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [7, 16],
        [8.5, 14],
        [10.5, 16],
        [9, 17],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [11, 11],
        [13, 9.5],
        [14, 12],
        [12, 13],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [14, 16.5],
        [16, 14],
        [18, 16],
        [16, 17],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'roof-shingle': P(3, ['stagger'], ...stagger([0, 1, 2], { x: 0, y: 1 })),
  'corrugated-sheet': P(4, ['pop'], pop(ALL, [12, 12], 0.08)),
  'drywall-panel': P(6, ['lift'], lift([0, 2, 3, 4, 5], [11.75, 21.5], 1)),
  'plywood-sheet': P(5, ['lift'], lift(ALL, [12, 20.5], 1)),
  'insulation-roll': P(3, ['swing'], swing([0, 1], [10, 12], 8)),
  'insulation-batt': P(4, ['pop'], pop(ALL, [12, 12], 0.08)),
  'cement-bag': P(3, ['press'], press(ALL, [12, 21], 1.2)),
  'mortar-tub': P(3, ['rattle'], rattle(ALL, [12, 18.5], 0.8)),
  'sand-pile': P(4, ['pop'], pop(ALL, [12, 19], 0.08)),
  'gravel-pile': P(4, ['pop'], pop(ALL, [12.1, 19], 0.08)),
}
