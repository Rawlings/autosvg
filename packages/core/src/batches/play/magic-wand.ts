// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'magic-wand': 'play',
  'magic-hat': 'play',
  'playing-cards': 'play',
  'poker-chip': 'play',
  'chess-pawn': 'play',
  'chess-knight': 'play',
  'chess-king': 'play',
  'chess-rook': 'play',
  domino: 'play',
  dartboard: 'play',
}

export const recipes: Record<string, Recipe> = {
  'magic-wand': () => [
    path('M4 20L14.5 9.5'),
    path('M12.5 11.5L14.5 9.5'),
    path('M17.5 3L17.5 7M15.5 5L19.5 5'),
    path('M8 4L8 7M6.5 5.5L9.5 5.5'),
    path('M19 12L19 15M17.5 13.5L20.5 13.5'),
  ],
  'magic-hat': (p) => [
    rect(3, 11, 18, 3, R(1.5, p, 1.5)),
    pline(
      [
        [6, 14],
        [7, 21.5],
        [17, 21.5],
        [18, 14],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M6.5 17.5L17.5 17.5'),
    path('M9.5 11C7.5 8.5 6 3.8 8.2 3S12 6.5 12 11'),
    path('M14.5 11C16.5 8.5 18 3.8 15.8 3S12 6.5 12 11'),
    path('M20 4L20 7M18.5 5.5L21.5 5.5'),
  ],
  'playing-cards': (p) => [
    rect(9, 5, 11, 15, R(2, p, 5.5)),
    path('M9 17.5L5 16.5A2 2 0 0 1 3.6 14.1L6 5.5A2 2 0 0 1 8.4 4L14 5'),
    path('M14.5 9.5L17 12.5L14.5 15.5L12 12.5Z'),
  ],
  'poker-chip': (p) => [
    round(12, 12, 9, p),
    path('M12 7.5C13.5 9.5 16 10.5 16 12.75C16 15 13.5 15.5 12 14C10.5 15.5 8 15 8 12.75C8 10.5 10.5 9.5 12 7.5z'),
    path('M12 14L12 16.5'),
    path('M10.5 3.1V5.5M13.5 3.1V5.5M10.5 18.5V20.9M13.5 18.5V20.9'),
    path('M3.1 10.5H5.5M3.1 13.5H5.5M18.5 10.5H20.9M18.5 13.5H20.9'),
  ],
  'chess-pawn': (p) => [
    round(12, 7, 3.5, p),
    path('M8.5 11L15.5 11'),
    path('M10 11C10 14.5 9 16.5 7 18.5L17 18.5C15 16.5 14 14.5 14 11'),
    rect(5.5, 18.5, 13, 2.5, R(1, p, 1.25)),
  ],
  'chess-knight': (p) => [
    path(
      'M7 18.5C7 15 9 13.5 11.5 11.5C10 12 8.5 13 7.5 14L5 12C6 9.5 8 6.5 10 5L10 2.5C12.5 4 18.5 5 18.5 12C18.5 14.5 18 16.5 17 18.5Z',
    ),
    rect(5.5, 18.5, 13, 2.5, R(1, p, 1.25)),
    dot(11, 8),
  ],
  'chess-king': (p) => [
    path('M12 2.5L12 8'),
    path('M9.5 4.5L14.5 4.5'),
    path(
      'M12 11C11 9 9.5 8 7.5 8C5 8 4 10 4 11.5C4 14 6.5 15.5 7 18.5L17 18.5C17.5 15.5 20 14 20 11.5C20 10 19 8 16.5 8C14.5 8 13 9 12 11Z',
    ),
    rect(5.5, 18.5, 13, 2.5, R(1, p, 1.25)),
  ],
  'chess-rook': (p) => [
    path('M6 3.5L9 3.5L9 6L10.5 6L10.5 3.5L13.5 3.5L13.5 6L15 6L15 3.5L18 3.5L18 9L16 10.5L17 18.5L7 18.5L8 10.5L6 9Z'),
    rect(5.5, 18.5, 13, 2.5, R(1, p, 1.25)),
    path('M8 10.5L16 10.5'),
  ],
  domino: (p) => [
    rect(6.5, 2.5, 11, 19, R(2, p, 5.5)),
    path('M6.5 12L17.5 12'),
    dot(10, 6),
    dot(14, 9),
    dot(10, 15),
    dot(12, 17),
    dot(14, 18.5),
  ],
  dartboard: (p) => [
    round(11, 13, 8.5, p),
    round(11, 13, 4.5, p),
    path('M11 13L19.14 4.86'),
    pline(
      [
        [18.5, 2.5],
        [19, 5],
        [21.5, 5.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'magic-wand': P(5, ['flicker'], flicker([2, 3, 4], [14, 9])),
  'magic-hat': P(6, ['lift'], lift([3, 4], [12, 11], 1)),
  'playing-cards': P(3, ['swing'], swing(1, [9, 19], -8)),
  'poker-chip': P(5, ['swing'], swing(ALL, [12, 12], 30)),
  'chess-pawn': P(4, ['lift'], lift(ALL, [12, 21], 1.5)),
  'chess-knight': P(3, ['lift'], lift(ALL, [11.75, 21], 1.5)),
  'chess-king': P(4, ['lift'], lift(ALL, [12, 21], 1.5)),
  'chess-rook': P(3, ['lift'], lift(ALL, [12, 21], 1.5)),
  domino: P(7, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  dartboard: P(4, ['press'], pop(1, [11, 13], 0.15)),
}
