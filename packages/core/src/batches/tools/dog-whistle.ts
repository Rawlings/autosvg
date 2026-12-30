// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dog-whistle': 'tools',
  'treat-pouch': 'tools',
  'litter-scoop': 'tools',
  'grooming-brush': 'tools',
  'deshedding-comb': 'tools',
  'pet-nail-clipper': 'tools',
  'pet-bathtub': 'tools',
  'pet-cone': 'tools',
  'pet-backpack': 'tools',
  'pet-gate': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'dog-whistle': (p) => [
    path('M3.5 11L15 11A5 5 0 1 1 10 17.5L9 15L3.5 15Z'),
    round(15, 16, 2, p),
    path('M9.5 8C9.5 4.5 14.5 4.5 14.5 8Z'),
    dot(8, 6),
    dot(10.5, 3.5),
    dot(13.5, 3.5),
  ],
  'treat-pouch': () => [
    path('M5 8.5L19 8.5L19 16.5C19 19.3 17 21 14.5 21L9.5 21C7 21 5 19.3 5 16.5Z'),
    path('M5 8.5C5 6.5 7 5.5 12 5.5S19 6.5 19 8.5'),
    path('M10 5.5L10 2.5L14 2.5L14 5.5'),
    path(
      'M10 13.8C9 12.8 7.6 14.1 8.7 15C7.6 15.9 9 17.2 10 16.2L14 16.2C15 17.2 16.4 15.9 15.3 15C16.4 14.1 15 12.8 14 13.8Z',
    ),
  ],
  'litter-scoop': (p) => [
    poly(
      [
        [2.5, 10.5],
        [10.5, 2.5],
        [17.5, 9.5],
        [12.5, 18],
        [6.5, 17.5],
      ],
      [2.5, 2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M13.5 13.5L20.5 20.5'),
    path('M7 11L10.5 7.5'),
    path('M9 14L13 10'),
  ],
  'grooming-brush': (p) => [
    rect(6, 2.5, 12, 12.5, R(5, p, 6)),
    path('M10.5 15L10.5 19.5C10.5 21.5 13.5 21.5 13.5 19.5L13.5 15'),
    dot(10, 7),
    dot(14, 7),
    dot(10, 11),
    dot(14, 11),
  ],
  'deshedding-comb': (p) => [
    rect(4, 2.5, 16, 5, R(1.5, p, 2.5)),
    path('M6 7.5L6 10.5M9 7.5L9 10.5M12 7.5L12 13.5M15 7.5L15 10.5M18 7.5L18 10.5'),
    path('M10.5 13.5L13.5 13.5L14 19.5A2 2 0 0 1 10 19.5Z'),
  ],
  'pet-nail-clipper': (p) => [
    round(12, 6.5, 4, p),
    path('M8 6.5L16 6.5'),
    path('M10 10C9.5 14 6 16 6.5 21'),
    path('M14 10C14.5 14 18 16 17.5 21'),
    path('M8.5 16.5L11 15.5L13 17.5L15.5 16.5'),
  ],
  'pet-bathtub': () => [
    path('M2.5 12.5L21.5 12.5L21.5 14C21.5 17 19 19 16 19L8 19C5 19 2.5 17 2.5 14Z'),
    path('M6.54 18.84L5.5 21M17.5 19L18.5 21'),
    path('M8 12.5L8 8C8 5.5 9.8 3.5 12 3.5S16 5.5 16 8L16 12.5'),
    path('M8.63 5.57C5.5 5 4 7.5 4.5 10.5M15.5 5.5C18.5 5 20 7.5 19.5 10.5'),
    dot(10.5, 9),
    dot(13.5, 9),
  ],
  'pet-cone': (p) => [
    round(12, 12, 9.5, p),
    path(
      'M7.5 9L8 6.5L11 8.5C11.7 8.3 12.3 8.3 13 8.5L16 6.5L16.5 9C17 10 17.3 11 17 12C17 15 15 17.5 12 17.5S7 15 7 12C6.7 11 7 10 7.5 9Z',
    ),
    dot(10, 11.5),
    dot(14, 11.5),
    path('M11 14h2l-1 1z'),
    path('M12 17.5L12 21.5M3.2 8.4L7 10M20.8 8.4L17 10'),
  ],
  'pet-backpack': (p) => [
    rect(4, 5, 16, 16.5, R(5, p, 8)),
    path('M9 5L9 4C9 3 10 2.5 12 2.5S15 3 15 4L15 5'),
    round(12, 13, 5.5, p),
    path('M9 10.5L11 12L13 12L15 10.5L15 14.5C15 16 13.7 17 12 17S9 16 9 14.5Z'),
    dot(11, 14),
    dot(13, 14),
  ],
  'pet-gate': () => [
    path('M3 8v13M21 8v13'),
    path('M3 13h18M3 19h18'),
    path('M7.5 13L7.5 19M12 13L12 19M16.5 13L16.5 19'),
    path('M8 13L8 8.5L7 3.5L10.5 6L13.5 6L17 3.5L16 8.5L16 13'),
    dot(10, 9.5),
    dot(14, 9.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dog-whistle': P(6, ['rattle'], rattle([0, 1], [3.5, 16], 0.8)),
  'treat-pouch': P(4, ['lift'], lift(ALL, [12, 21], 1)),
  'litter-scoop': P(4, ['lift'], swing(ALL, [20.5, 20.5], 6)),
  'grooming-brush': P(6, ['rattle'], rattle(ALL, [12, 21], 1)),
  'deshedding-comb': P(3, ['press'], press(ALL, [12, 2.5], 1)),
  'pet-nail-clipper': P(5, ['press'], press(1, [12, 6.5], 1.5)),
  'pet-bathtub': P(6, ['swing'], swing(ALL, [12, 21], 4)),
  'pet-cone': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'pet-backpack': P(6, ['lift'], lift(ALL, [12, 21.5], 1)),
  'pet-gate': P(6, ['lift'], lift([3, 4, 5], [12, 13], 1)),
}
