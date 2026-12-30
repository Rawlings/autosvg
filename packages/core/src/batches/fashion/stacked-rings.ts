// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'stacked-rings': 'fashion',
  birthstone: 'fashion',
  diadem: 'fashion',
  'hairpin-ornament': 'fashion',
  cameo: 'fashion',
  medallion: 'fashion',
  amulet: 'fashion',
  'beaded-necklace': 'fashion',
  bead: 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'stacked-rings': (p) => [
    path('M8 9V6.5C8 4 9.8 2.5 12 2.5S16 4 16 6.5V9M8 18V21.5M16 18V21.5'),
    rect(5.5, 9, 13, 3, R(1.5, p, 1.5)),
    rect(5.5, 12, 13, 3, R(1.5, p, 1.5)),
    rect(5.5, 15, 13, 3, R(1.5, p, 1.5)),
  ],
  birthstone: (p) => [
    poly(
      [
        [12, 2.5],
        [18.5, 8],
        [18.5, 16],
        [12, 21.5],
        [5.5, 16],
        [5.5, 8],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [12, 7.5],
        [15, 10],
        [15, 14],
        [12, 16.5],
        [9, 14],
        [9, 10],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 2.81L12 7.65'),
    path('M12 16.35L12 21.19'),
  ],
  diadem: (p) => [
    path('M2.5 15.5C6 13 9 12.5 12 12.5S18 13 21.5 15.5L21.5 19.5C18 17.3 15 16.5 12 16.5S6 17.3 2.5 19.5Z'),
    round(12, 7, 2.5, p),
    round(5.5, 9, 1.5, p),
    round(18.5, 9, 1.5, p),
  ],
  'hairpin-ornament': (p) => [
    path('M11 10.53L20.5 20.5'),
    round(8, 8, 2.5, p),
    path(
      'M8 2.8Q10.8 2.8 10.5 5.5Q13.2 5.2 13.2 8Q13.2 10.8 10.5 10.5Q10.8 13.2 8 13.2Q5.2 13.2 5.5 10.5Q2.8 10.8 2.8 8Q2.8 5.2 5.5 5.5Q5.2 2.8 8 2.8Z',
    ),
    path('M8 13.2L7 19'),
    round(7, 20, 1, p),
  ],
  cameo: () => [
    path('M12 2.5C17 2.5 20 6.8 20 12S17 21.5 12 21.5S4 17.2 4 12S7 2.5 12 2.5Z'),
    path(
      'M9.5 18C11 16.5 11 15.5 10.5 14.5C9.5 14.8 8.8 14.2 9.2 13.2L8.5 12.3L9.8 10.5C9.8 8 11 6.5 13 6.5C15.5 6.5 16 9 15 11C14.3 12.5 13.2 13 13.5 15C13.8 16 14.5 17 15.5 17.5',
    ),
  ],
  medallion: (p) => [
    path('M7 2.5L10.1 9.81'),
    path('M17 2.5L13.9 9.81'),
    round(12, 15.5, 6, p),
    poly(
      [
        [12, 12.2],
        [13, 14.4],
        [15.4, 14.6],
        [13.6, 16.2],
        [14.1, 18.6],
        [12, 17.3],
        [9.9, 18.6],
        [10.4, 16.2],
        [8.6, 14.6],
        [11, 14.4],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  amulet: (p) => [
    path('M5 2.5C6 6 9 7.5 12 8C15 7.5 18 6 19 2.5'),
    path('M12 8C16.5 10 18.5 13.5 18.5 16C18.5 19.5 15.5 21.5 12 21.5S5.5 19.5 5.5 16C5.5 13.5 7.5 10 12 8Z'),
    path('M8 15.5C10.5 11.5 13.5 11.5 16 15.5C13.5 19.5 10.5 19.5 8 15.5Z'),
    round(12, 15.5, 1, p),
  ],
  'beaded-necklace': (p) => [
    round(5.5, 9, 2, p),
    round(7.5, 15, 2, p),
    round(12, 19, 2, p),
    round(16.5, 15, 2, p),
    round(18.5, 9, 2, p),
    path(
      'M6.13 10.9L6.87 13.1M8.99 16.33L10.51 17.67M13.49 17.67L15.01 16.33M17.13 13.1L17.87 10.9M5.5 7L5.5 3.5M18.5 7L18.5 3.5',
    ),
  ],
  bead: (p) => [
    path('M8 5.5H16C17.8 7 18.5 9.5 18.5 12S17.8 17 16 18.5H8C6.2 17 5.5 14.5 5.5 12S6.2 7 8 5.5Z'),
    path('M2.5 12L5.5 12'),
    path('M18.5 12L21.5 12'),
    pline(
      [
        [5.66, 9.98],
        [9, 14],
        [12, 10],
        [15, 14],
        [18.34, 9.98],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'stacked-rings': P(4, ['bounce'], lift([1, 2, 3], [12, 13.5], 1)),
  birthstone: P(4, ['pop'], pop(ALL, [12, 12], 0.1)),
  diadem: P(4, ['pop'], pop([1, 2, 3], [12, 12.5], 0.12)),
  'hairpin-ornament': P(5, ['swing'], swing([3, 4], [8, 13.2], 12)),
  cameo: P(2, ['pop'], pop(ALL, [12, 12], 0.08)),
  medallion: P(4, ['swing'], swing(ALL, [12, 2.5], 6)),
  amulet: P(4, ['swing'], swing([1, 2, 3], [12, 8], 10)),
  'beaded-necklace': P(6, ['swing'], swing(ALL, [12, 3.5], 4)),
  bead: P(4, ['swing'], swing(ALL, [2.5, 12], 8)),
}
