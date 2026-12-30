// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hose-reel': 'garden',
  'lawn-mower': 'garden',
  'plant-pot': 'garden',
  'seedling-tray': 'garden',
  'compost-bin': 'garden',
}

export const recipes: Record<string, Recipe> = {
  'hose-reel': () => [
    path(
      'M10 10C10 9.17 10.67 8.5 11.5 8.5C12.33 8.5 13 9.17 13 10C13 11.66 11.66 13 10 13C8.34 13 7 11.66 7 10C7 7.51 9.01 5.5 11.5 5.5C13.99 5.5 16 7.51 16 10C16 13.31 13.31 16 10 16C6.69 16 4 13.31 4 10C4 5.86 7.36 2.5 11.5 2.5C15.64 2.5 19 5.86 19 10L19 16',
    ),
    path('M6.56 14.91L4 21.5'),
    path('M12.87 15.27L15.5 21.5'),
    path('M18 16L20 16L19.8 20L18.2 20Z'),
  ],
  'lawn-mower': (p) => [
    round(5.5, 18, 2.5, p),
    round(17, 18, 2.5, p),
    path('M3 15.5L3 11L15 11L18 15.5Z'),
    pline(
      [
        [7, 11],
        [7, 7.5],
        [12, 7.5],
        [13, 11],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [15, 11],
        [19.5, 3.5],
        [21, 3.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'plant-pot': (p) => [
    rect(4, 10, 16, 4, R(1, p, 2)),
    path('M6 14L7.5 21L16.5 21L18 14'),
    path('M12 10C12 6 14.5 4 18 4C18 7.5 15.5 10 12 10Z'),
    path('M12 10C12 7.5 10 6 7 6C7 8.5 9 10 12 10Z'),
  ],
  'seedling-tray': () => [
    path('M3 13L21 13L19.5 19L4.5 19Z'),
    path('M9 13L9.5 19'),
    path('M15 13L14.5 19'),
    path('M7 13L7 9'),
    path('M7 9C4.5 9 3 7.5 3 5C5.5 5 7 6.5 7 9C7 6.5 8.5 5 11 5C11 7.5 9.5 9 7 9Z'),
    path('M17 13L17 9'),
    path('M17 9C14.5 9 13 7.5 13 5C15.5 5 17 6.5 17 9C17 6.5 18.5 5 21 5C21 7.5 19.5 9 17 9Z'),
  ],
  'compost-bin': (p) => [
    poly(
      [
        [5, 7],
        [19, 7],
        [17.5, 20],
        [6.5, 20],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M4 7L20 7'),
    path('M9 7L9 4L15 4L15 7'),
    path('M9 16C9 12 11 10 15 10C15 14 13 16 9 16ZM9 16L12 13'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hose-reel': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'lawn-mower': P(5, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'plant-pot': P(4, ['swing'], swing([2, 3], [12, 10], 8)),
  'seedling-tray': P(7, ['swing'], swing([3, 4], [7, 13], 6), swing([5, 6], [17, 13], 6)),
  'compost-bin': P(4, ['rattle'], rattle(ALL, [12, 20], 0.8)),
}
