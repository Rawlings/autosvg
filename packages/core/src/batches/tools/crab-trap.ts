// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'crab-trap': 'tools',
  'net-float': 'tools',
  'net-needle': 'tools',
  'gaff-hook': 'tools',
  harpoon: 'tools',
  'boat-winch': 'tools',
  'rope-coil': 'tools',
  'cork-buoy': 'tools',
  'marker-flag': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'crab-trap': (p) => [
    poly(
      [
        [6, 7.5],
        [18, 7.5],
        [21.5, 20.5],
        [2.5, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10 7.5L8 20.5'),
    path('M14 7.5L16 20.5'),
    path('M4.23 14L19.77 14'),
    path('M12 7.5L12 4'),
  ],
  'net-float': (p) => [
    path('M2.5 7L21.5 7'),
    rect(7.5, 4, 9, 6, R(3, p, 3)),
    path('M4 13L8 17L12 13L16 17L20 13'),
    path('M4 21L8 17L12 21L16 17L20 21'),
  ],
  'net-needle': () => [
    path('M12 2.5C15 5 16 7.5 16 10.5L16 21.5L13.5 21.5L12 19L10.5 21.5L8 21.5L8 10.5C8 7.5 9 5 12 2.5Z'),
    path('M12 7L12 13.5'),
    path('M8 13.5L16 16.5'),
  ],
  'gaff-hook': (p) => [
    path('M4 20L15 6C17.5 2.5 21.5 3.5 21.5 7.5C21.5 10 20 11.5 18 13'),
    path('M4 20L8 15'),
    poly(
      [
        [6.82, 12.8],
        [9.58, 14.96],
        [4.66, 21.26],
        [1.9, 19.11],
      ],
      [1.7, 1.7, 1.7, 1.7],
      p,
    ),
  ],
  harpoon: () => [
    path('M7 17L17.41 6.43'),
    path('M21.5 2.5L20 10L17.5 6.5L14 4Z'),
    path('M7 17C3 17 1.5 21 4.5 21.5S8.5 18.5 11.5 19S14 22 17.5 21.5'),
  ],
  'boat-winch': (p) => [
    round(10, 10, 6, p),
    round(10, 10, 2, p),
    path('M10 8L10 4'),
    pline(
      [
        [16, 10],
        [20.5, 10],
        [20.5, 6],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6 14.5L4 20L16 20L14 14.5'),
  ],
  'rope-coil': () => [
    path('M12 3.5C6 3.5 2.5 6 2.5 9.5S6 15.5 12 15.5S21.5 13 21.5 9.5S18 3.5 12 3.5Z'),
    path('M12 7C8.5 7 7 8 7 9.5S8.5 12 12 12S17 11 17 9.5S15.5 7 12 7Z'),
    path('M16 15C16 17 17 19 20 21'),
  ],
  'cork-buoy': () => [
    path('M12 2.5L12 5.5'),
    path('M12 5.5C15 5.5 16.5 7.5 17 11C17.5 15 17 18.5 12 18.5S6.5 15 7 11C7.5 7.5 9 5.5 12 5.5Z'),
    path('M6.9 12L17.1 12'),
    path('M12 18.5L12 21.5'),
  ],
  'marker-flag': (p) => [
    path('M7 3L7 14'),
    path('M7 3L19 6.5L7 10Z'),
    rect(4, 14, 6, 3.5, R(1.7, p, 1.75)),
    path('M3 20.5C5 19.5 6 19.5 7.5 20.5S10.5 21.5 12 20.5S15 19.5 16.5 20.5S19.5 21.5 21 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'crab-trap': P(5, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'net-float': P(4, ['bob'], lift(ALL, [12, 12.5], 1)),
  'net-needle': P(3, ['swing'], swing(ALL, [12, 12], 8)),
  'gaff-hook': P(3, ['swing'], swing(ALL, [2.59, 20.58], 6)),
  harpoon: P(3, ['lift'], lift([0, 1], [14.25, 9.75], 0.9)),
  'boat-winch': P(5, ['swing'], swing([0, 1, 2], [10, 10], 12)),
  'rope-coil': P(3, ['swing'], swing(ALL, [12, 3.5], 5)),
  'cork-buoy': P(4, ['bob'], lift(ALL, [12, 12], 1)),
  'marker-flag': P(4, ['swing'], swing(1, [7, 6.5], 6)),
}
