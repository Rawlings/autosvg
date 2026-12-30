// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'louvre-pyramid': 'places',
  'edinburgh-castle': 'places',
  'giants-causeway': 'places',
  'london-eye': 'places',
  pantheon: 'places',
  'roman-aqueduct': 'places',
  amphitheater: 'places',
  'triumphal-column': 'places',
  'blue-domed-church': 'places',
  'stave-church': 'places',
}

export const recipes: Record<string, Recipe> = {
  'louvre-pyramid': (p) => [
    poly(
      [
        [2, 19],
        [12, 4],
        [22, 19],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M12 4l-4 15M12 4l4 15'),
    path('M5.5 13.8L12 19L18.5 13.8'),
  ],
  'edinburgh-castle': (p) => [
    path('M6 13L6 8L8 8L8 9.5L10 9.5L10 8L12 8L12 13'),
    path('M12 13V5h6v8'),
    poly(
      [
        [11.5, 5],
        [15, 2.5],
        [18.5, 5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M2.5 21L4.3 16L6 13L19 13L20.5 17L21.5 21Z'),
    path('M9 21l2-4-1-2'),
  ],
  'giants-causeway': (p) => [
    poly(
      [
        [3, 11],
        [4.5, 9],
        [7.5, 9],
        [9, 11],
        [7.5, 13],
        [4.5, 13],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [9, 6],
        [10.5, 4],
        [13.5, 4],
        [15, 6],
        [13.5, 8],
        [10.5, 8],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [15, 14],
        [16.5, 12],
        [19.5, 12],
        [21, 14],
        [19.5, 16],
        [16.5, 16],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path(
      'M3 11L3 21M4.5 13L4.5 21M7.5 13L7.5 21M9 6L9 21M10.5 8L10.5 21M13.5 8L13.5 21M15 6L15 21M16.5 16L16.5 21M19.5 16L19.5 21M21 14L21 21',
    ),
  ],
  'london-eye': (p) => [
    round(12, 10.5, 7.5, p),
    round(12, 10.5, 1, p),
    path('M12 3L12 9.5M12 11.5L12 18M4.5 10.5L11 10.5M13 10.5L19.5 10.5M6.7 5.2L11.3 9.8M17.3 5.2L12.7 9.8'),
    path('M12 11.5L8 21.5M12 11.5L16 21.5'),
    path('M5 21.5L19 21.5'),
  ],
  pantheon: (p) => [
    path('M6.5 10.9C7 6.5 9 4 12 4S17 6.5 17.5 10.9'),
    poly(
      [
        [4, 12.5],
        [12, 7.5],
        [20, 12.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M6 12.5L6 20.5M10 12.5L10 20.5M14 12.5L14 20.5M18 12.5L18 20.5'),
    path('M2.5 20.5L21.5 20.5'),
  ],
  'roman-aqueduct': () => [
    path('M3 4v8M21 4v8M3 4h18'),
    path('M3 12L21 12'),
    path('M3 12V9c0-4 6-4 6 0v3M9 12V9c0-4 6-4 6 0v3M15 12V9c0-4 6-4 6 0v3'),
    path('M3 21v-4c0-4 6-4 6 0v4M15 21v-4c0-4 6-4 6 0v4M9 21v-4c0-4 6-4 6 0v4'),
    path('M3 21L21 21'),
  ],
  amphitheater: () => [
    path('M2.5 8C2.5 5.8 6.8 4 12 4S21.5 5.8 21.5 8S17.2 12 12 12S2.5 10.2 2.5 8Z'),
    path('M2.5 8L2.5 17C2.5 19.2 6.8 21 12 21S21.5 19.2 21.5 17L21.5 8'),
    path(
      'M5.5 19.8L5.5 17C5.5 15 8.5 15 8.5 17L8.5 20.7M10.5 21L10.5 18C10.5 16 13.5 16 13.5 18L13.5 21M15.5 20.7L15.5 17C15.5 15 18.5 15 18.5 17L18.5 19.8',
    ),
  ],
  'triumphal-column': (p) => [
    round(12, 4.5, 2, p),
    path('M12 6.5L12 8'),
    path('M10 8L14 8'),
    path('M10 8v10M14 8v10'),
    rect(7, 18, 10, 3.5, R(0.5, p, 1.75)),
    path('M10 5L7 3M14 5l3-2'),
  ],
  'blue-domed-church': () => [
    path('M6 12C6 8 8.5 6 12 6S18 8 18 12Z'),
    path('M12 6L12 2.5M10.5 4L13.5 4'),
    path('M6 12v9h12v-9'),
    path('M10 21L10 17.5C10 16.3 10.9 15.5 12 15.5S14 16.3 14 17.5L14 21'),
    path('M3 21L21 21'),
  ],
  'stave-church': (p) => [
    poly(
      [
        [8.5, 8],
        [12, 3.5],
        [15.5, 8],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [6, 13],
        [10, 9.5],
        [14, 9.5],
        [18, 13],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [3.5, 17.5],
        [7, 14],
        [17, 14],
        [20.5, 17.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M10 8L10 9.5M14 8L14 9.5M8 11.25L8 14M16 11.25L16 14'),
    path('M6 15L6 21L18 21L18 15M10.5 21L10.5 19A1.5 1.5 0 0 1 13.5 19L13.5 21'),
    path('M12 3.82L12 3.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'louvre-pyramid': P(3, ['pop'], pop(ALL, [12, 19], 0.08)),
  'edinburgh-castle': P(5, ['lift'], lift(2, [15, 5], 1)),
  'giants-causeway': P(4, ['lift'], lift(1, [12, 8], 1)),
  'london-eye': P(5, ['spin'], swing([0, 2], [12, 10.5], 25)),
  pantheon: P(4, ['pop'], pop(0, [12, 10.9], 0.1)),
  'roman-aqueduct': P(5, ['bob'], lift(0, [12, 4], 1), lift(2, [12, 12], 0.8)),
  amphitheater: P(3, ['pop'], pop(ALL, [12, 21], 0.08)),
  'triumphal-column': P(6, ['lift'], lift([0, 1, 5], [12, 8], 1)),
  'blue-domed-church': P(5, ['pop'], pop(0, [12, 12], 0.1)),
  'stave-church': P(6, ['lift'], lift([0, 5], [12, 8], 1)),
}
