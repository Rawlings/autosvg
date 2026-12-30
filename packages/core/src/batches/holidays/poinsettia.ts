// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  poinsettia: 'holidays',
  'candy-cane': 'holidays',
  'gingerbread-house': 'holidays',
  'santa-hat': 'holidays',
  'santa-face': 'holidays',
  'santa-sleigh': 'holidays',
  reindeer: 'holidays',
  snowman: 'holidays',
  'elf-hat': 'holidays',
  'jingle-bell': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  poinsettia: (p) => [
    path('M12 9.5C9.5 7 10 4 12 2.5C14 4 14.5 7 12 9.5Z'),
    path('M12 14.5C14.5 17 14 20 12 21.5C10 20 9.5 17 12 14.5Z'),
    path('M9.5 12C7 14.5 4 14 2.5 12C4 10 7 9.5 9.5 12Z'),
    path('M14.5 12C17 9.5 20 10 21.5 12C20 14 17 14.5 14.5 12Z'),
    path(
      'M5.5 5.5C8.5 5 10 6.5 10 10C6.5 10 5 8.5 5.5 5.5ZM18.5 5.5C15.5 5 14 6.5 14 10C17.5 10 19 8.5 18.5 5.5ZM5.5 18.5C5 15.5 6.5 14 10 14C10 17.5 8.5 19 5.5 18.5ZM18.5 18.5C19 15.5 17.5 14 14 14C14 17.5 15.5 19 18.5 18.5Z',
    ),
    round(12, 12, 1, p),
  ],
  'candy-cane': () => [
    path('M10 21.5L6 21.5L6 9C6 5.7 8.7 3 12 3S18 5.7 18 9L18 11L14 11L14 9C14 7.9 13.1 7 12 7S10 7.9 10 9Z'),
    path('M6 12L10 15'),
    path('M6 16L10 19'),
    path('M10.42 3.21L12 7'),
  ],
  'gingerbread-house': (p) => [
    poly(
      [
        [2.5, 11],
        [12, 3],
        [21.5, 11],
      ],
      [1, 1, 1],
      p,
    ),
    path('M5 11v10h14V11'),
    rect(9.5, 15.5, 5, 5.5, R(2, p, 2.5)),
    round(12, 7.5, 1.5, p),
    path('M5 12C6.2 13.8 7.4 13.8 8.5 12S10.8 10.2 12 12S14.3 13.8 15.5 12S17.8 10.2 19 12'),
  ],
  'santa-hat': (p) => [
    path('M4 17C4.5 9 8 4 13 4C17 4 19.2 7.5 19 11C18 9 17 8.2 15.5 8.2L17 17Z'),
    rect(2.5, 17, 16, 4, R(2, p, 2)),
    round(19, 13, 2, p),
  ],
  'santa-face': (p) => [
    path('M6 10C6 5.5 8.5 2.5 12 2.5S18 5.5 18 10Z'),
    round(9.5, 13, 0.5, p),
    round(14.5, 13, 0.5, p),
    path('M6 10C3.5 13 4 17 7 18C7 20 9.5 21.5 12 21.5S17 20 17 18C20 17 20.5 13 18 10'),
    path('M12 16C11 15 8.5 14.5 7.5 16C8.5 17.5 11 17.5 12 16ZM12 16C13 15 15.5 14.5 16.5 16C15.5 17.5 13 17.5 12 16Z'),
  ],
  'santa-sleigh': () => [
    path(
      'M3 6C5 6 6 7 6 9L6 12C6 13.5 7 14 8 14L16 14C19 14 20 12 20 10C20 8.5 19 8 18 8C16.5 8 16 9 16 10.5C13 10.5 10.5 10 10 7.5L9.5 6Z',
    ),
    path('M8 14L7 18'),
    path('M15 14L16 18'),
    path('M3 18L19 18C20.5 18 21.5 17 21.5 15.5'),
  ],
  reindeer: (p) => [
    path('M12 21.5C9.5 21.5 8 19.5 7.5 16.5L6.5 11C8.5 9.5 15.5 9.5 17.5 11L16.5 16.5C16 19.5 14.5 21.5 12 21.5Z'),
    path('M8.08 10.32C5 9 4 7 4.5 3M4.5 6.5L2.5 5M6 8.5C6.5 6.5 7.5 5.5 9 5'),
    path('M15.92 10.32C19 9 20 7 19.5 3M19.5 6.5L21.5 5M18 8.5C17.5 6.5 16.5 5.5 15 5'),
    round(12, 18, 1.5, p),
    dot(9.5, 13.5),
    dot(14.5, 13.5),
  ],
  snowman: (p) => [
    round(12, 16, 5.5, p),
    round(12, 8, 3, p),
    path('M8 4.75L16 4.75M9.5 4.75L9.5 2.5L14.5 2.5L14.5 4.75'),
    path('M3 11L7.2 13.5'),
    path('M21 11L16.8 13.5'),
    dot(12, 16),
  ],
  'elf-hat': (p) => [
    path('M4.5 17C5 10 7.5 4 12.5 3C16.5 2 19.5 5 19.5 10C18 7.5 16 6.5 14 7.5L18.5 17Z'),
    poly(
      [
        [2.5, 17],
        [20.5, 17],
        [17.5, 21],
        [14.5, 19],
        [11.5, 21.5],
        [8.5, 19],
        [5.5, 21],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(19.5, 12, 2, p),
  ],
  'jingle-bell': (p) => [
    round(12, 13.5, 7.5, p),
    round(12, 4.5, 2, p),
    path('M4.8 11.5L19.2 11.5'),
    path('M9.5 16.5L14.5 16.5'),
    round(8, 16.5, 1.5, p),
    round(16, 16.5, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  poinsettia: P(6, ['pop'], pop(ALL, [12, 12], 0.08)),
  'candy-cane': P(4, ['swing'], swing(ALL, [12, 21.5], 8)),
  'gingerbread-house': P(5, ['pop'], pop(2, [12, 21], 0.1)),
  'santa-hat': P(3, ['swing'], swing(2, [19, 11], 14)),
  'santa-face': P(5, ['swing'], swing(ALL, [12, 21.5], 6)),
  'santa-sleigh': P(4, ['lift'], lift(ALL, [12.25, 18], 1)),
  reindeer: P(6, ['pop'], pop(3, [12, 18], 0.3)),
  snowman: P(6, ['swing'], swing([1, 2], [12, 10.5], 8)),
  'elf-hat': P(3, ['swing'], swing(2, [19.5, 10], 14)),
  'jingle-bell': P(6, ['swing'], swing(ALL, [12, 2.5], 12)),
}
