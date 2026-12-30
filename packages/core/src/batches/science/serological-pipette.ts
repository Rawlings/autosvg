// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'serological-pipette': 'science',
  'multichannel-pipette': 'science',
  'microscope-slide': 'science',
  'cover-slip': 'science',
  'well-plate': 'science',
  'culture-flask': 'science',
  cryovial: 'science',
  'cryogenic-dewar': 'science',
  'lab-freezer': 'science',
  'fume-hood': 'science',
}

export const recipes: Record<string, Recipe> = {
  'serological-pipette': (p) => [
    poly(
      [
        [14.83, 4.64],
        [18.36, 8.17],
        [9.17, 17.36],
        [5.64, 13.83],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M15.43 5.26L19 7.5'),
    path('M17.5 6L20 3.5'),
    path('M7.41 15.59L3 21'),
    path('M10.98 8.48L13 10.5'),
    path('M8.48 10.98L10.5 13'),
  ],
  'multichannel-pipette': (p) => [
    rect(9.5, 2.5, 5, 8, R(2, p, 2.5)),
    rect(4, 10.5, 16, 4, R(1, p, 2)),
    path('M6 14.5L6 21.5'),
    path('M10 14.5L10 21.5'),
    path('M14 14.5L14 21.5'),
    path('M18 14.5L18 21.5'),
  ],
  'microscope-slide': (p) => [
    rect(2.5, 7, 19, 10, R(1.5, p, 5)),
    path('M7 7L7 17'),
    round(14.5, 12, 2.5, p),
    dot(14.5, 12),
  ],
  'cover-slip': (p) => [
    poly(
      [
        [7, 8.5],
        [16, 3],
        [20, 7.5],
        [11, 13],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(2.5, 16, 19, 5.5, R(1.5, p, 2.75)),
    path('M6.5 16L6.5 21.5'),
  ],
  'well-plate': (p) => [
    poly(
      [
        [2.5, 5],
        [19, 5],
        [21.5, 7.5],
        [21.5, 19],
        [2.5, 19],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(7, 9.5, 1.5, p),
    round(12, 9.5, 1.5, p),
    round(17, 9.5, 1.5, p),
    round(7, 14.5, 1.5, p),
    round(12, 14.5, 1.5, p),
    round(17, 14.5, 1.5, p),
  ],
  'culture-flask': (p) => [
    poly(
      [
        [2, 12],
        [12.5, 12],
        [16.5, 7.5],
        [20, 11],
        [15.5, 15],
        [15.5, 20.5],
        [2, 20.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [18.65, 3.32],
        [22.18, 6.85],
        [19.35, 9.68],
        [15.82, 6.15],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M2 16.5L15.5 16.5'),
  ],
  cryovial: (p) => [
    rect(7.5, 2.5, 9, 4.5, R(1, p, 2.25)),
    path('M8.5 7L8.5 18.5C8.5 22.5 15.5 22.5 15.5 18.5L15.5 7'),
    path('M12 10.5L12 16.5M9.8 12L14.2 15M14.2 12L9.8 15'),
  ],
  'cryogenic-dewar': (p) => [
    path(
      'M9 6L9 8C6 9 4.5 10.5 4.5 13L4.5 19A2.5 2.5 0 0 0 7 21.5L17 21.5A2.5 2.5 0 0 0 19.5 19L19.5 13C19.5 10.5 18 9 15 8L15 6Z',
    ),
    rect(8, 2.5, 8, 3.5, R(1, p, 1.75)),
    path('M4.5 12L3 12L3 17L4.5 17M19.5 12L21 12L21 17L19.5 17'),
    path('M4.5 15L19.5 15'),
  ],
  'lab-freezer': (p) => [
    rect(5, 2.5, 14, 19, R(2.5, p, 7)),
    path('M5 8L19 8'),
    path('M8.5 5.2L11 5.2'),
    path('M12 11L12 18M9 12.7L15 16.2M15 12.7L9 16.2'),
    path('M16.5 11L16.5 14'),
  ],
  'fume-hood': (p) => [
    rect(3, 7, 18, 14.5, R(1.5, p, 7.25)),
    path('M9 7L9 2.5L15 2.5L15 7'),
    rect(6, 10, 12, 7.5, R(1, p, 3.75)),
    path('M11 12L11 13.5L9.5 17.5L14.5 17.5L13 13.5L13 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'serological-pipette': P(6, ['press'], press(ALL, [3, 21], 1)),
  'multichannel-pipette': P(6, ['press'], press([2, 3, 4, 5], [12, 14.5], 1)),
  'microscope-slide': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'cover-slip': P(3, ['lift'], lift(0, [13.5, 8], 1.2)),
  'well-plate': P(7, ['flicker'], flicker([1, 2, 3], [12, 9.5])),
  'culture-flask': P(3, ['rattle'], rattle(ALL, [11.88, 20.5], 0.8)),
  cryovial: P(3, ['pop'], pop(2, [12, 13.5], 0.12)),
  'cryogenic-dewar': P(4, ['rattle'], rattle(1, [12, 4.25], 0.8)),
  'lab-freezer': P(5, ['pop'], pop(3, [12, 14.5], 0.12)),
  'fume-hood': P(4, ['lift'], lift(2, [12, 10], -1)),
}
