// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  pulaski: 'tools',
  'brush-cutter': 'tools',
  'tree-caliper': 'tools',
  'marking-paint-can': 'tools',
  'arborist-harness': 'tools',
  'throw-line': 'tools',
  'chain-oil-can': 'tools',
}

export const recipes: Record<string, Recipe> = {
  pulaski: () => [
    path('M3.5 21C7 19.5 9 15.5 12.8 9.8'),
    path(
      'M10 3L15 6L16.5 7.5C18 8.7 19.3 9.2 20.7 9.7C20.5 12.5 18.5 14.5 15.7 14.7C15.2 13.3 14.7 11.7 13.5 10.5L12 9L6.5 7.5Z',
    ),
  ],
  'brush-cutter': (p) => [
    path('M8.47 15.53L18.5 5.5'),
    round(6, 18, 3.5, p),
    dot(6, 18),
    poly(
      [
        [19, 2.17],
        [21.83, 5],
        [19, 7.83],
        [16.17, 5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M11.5 8.5C12.5 8.5 14.5 9 15.5 10S17 13 17 14'),
  ],
  'tree-caliper': (p) => [
    path('M2 6.5L22 6.5M9 3.5L9 6.5M12.5 3.5L12.5 6.5M16 3.5L16 6.5M19.5 3.5L19.5 6.5'),
    poly(
      [
        [3, 6.5],
        [6, 6.5],
        [6, 18.5],
        [3, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [16, 6.5],
        [19, 6.5],
        [19, 21.5],
        [16, 18.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(11, 14, 5, p),
    dot(11, 14),
  ],
  'marking-paint-can': (p) => [
    rect(4, 9, 9, 12.5, R(2, p, 4.5)),
    path('M6 9L6 7.5C6 5 11 5 11 7.5L11 9'),
    path('M8.5 5.63L8.5 3'),
    path('M15.5 5L20.5 10'),
    path('M20.5 5L15.5 10'),
  ],
  'arborist-harness': (p) => [
    rect(3, 3, 18, 4.5, R(2, p, 2.25)),
    round(12, 10, 2.5, p),
    path('M6 7.5L6 14.5M18 7.5L18 14.5'),
    rect(2.5, 14.5, 8, 6.5, R(3.2, p, 3.25)),
    rect(13.5, 14.5, 8, 6.5, R(3.2, p, 3.25)),
    path('M9.32 15.22L12 12.5L14.68 15.22'),
  ],
  'throw-line': () => [
    path('M2.5 9L21.5 5.5'),
    path('M9.05 15.06C9 9 10 3 14 3S18.5 7 18.5 12'),
    path('M18.5 12C20.5 14.5 21.5 16 21.5 17.5A3 3 0 0 1 15.5 17.5C15.5 16 16.5 14.5 18.5 12Z'),
    path('M2.5 18.5C2.5 16.5 5 15 8 15S13.5 16.5 13.5 18.5S11 22 8 22S2.5 20.5 2.5 18.5Z'),
    path('M5.5 18.5C5.5 18 6.5 17.5 8 17.5S10.5 18 10.5 18.5S9.5 19.5 8 19.5S5.5 19 5.5 18.5Z'),
  ],
  'chain-oil-can': (p) => [
    path('M6.5 21L6.5 10.5L10 7L14.5 7L17.5 10.5L17.5 21Z'),
    pline(
      [
        [11, 7],
        [11, 3.5],
        [14.5, 3.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M11.5 12.5C13.5 15 14.5 16.5 14.5 18A2.5 2.5 0 0 1 9.5 18C9.5 16.5 10 15 11.5 12.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  pulaski: P(2, ['swing'], swing(ALL, [3.5, 21], 8)),
  'brush-cutter': P(5, ['rattle'], rattle(ALL, [11.85, 12.15], 0.8)),
  'tree-caliper': P(5, ['press'], press(2, [19, 13.65], -1)),
  'marking-paint-can': P(5, ['press'], press(2, [8.5, 5.63], 1)),
  'arborist-harness': P(6, ['swing'], swing(ALL, [12, 3], 6)),
  'throw-line': P(5, ['swing'], swing(2, [18.5, 12], 8)),
  'chain-oil-can': P(3, ['press'], press(ALL, [12, 21], 1)),
}
