// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  placemat: 'tools',
  tablecloth: 'tools',
  'table-number': 'tools',
  'reservation-sign': 'tools',
  'menu-board': 'tools',
  'menu-stand': 'tools',
  'bill-folder': 'tools',
  'gravy-boat': 'tools',
}

export const recipes: Record<string, Recipe> = {
  placemat: (p) => [
    rect(2.5, 5, 19, 14, R(2, p, 7)),
    round(12, 12, 3.5, p),
    path('M5.5 8.5L5.5 15.5'),
    path('M18.5 8.5L18.5 15.5'),
  ],
  tablecloth: () => [
    path(
      'M5.5 4.5L18.5 4.5L21 15.5C19.5 16.5 18 16.5 16.5 15.5C15 16.5 13.5 16.5 12 15.5C10.5 16.5 9 16.5 7.5 15.5C6 16.5 4.5 16.5 3 15.5Z',
    ),
    path('M6 16.16L6 19.5'),
    path('M18 16.16L18 19.5'),
    path('M8.5 8L7.5 12.5'),
    path('M15.5 8L16.5 12.5'),
  ],
  'table-number': (p) => [
    rect(5, 3, 14, 12, R(2, p, 6)),
    path('M10.5 7.5L12.5 6L12.5 12'),
    path('M12 15L12 20.5'),
    path('M7.5 20.5L16.5 20.5'),
  ],
  'reservation-sign': (p) => [
    poly(
      [
        [2.5, 19],
        [5.5, 5.5],
        [18.5, 5.5],
        [21.5, 19],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.5 15.5L9.5 9L12.5 9C15.2 9 15.2 12.5 12.5 12.5L9.5 12.5'),
    path('M12.5 12.5L15 15.5'),
  ],
  'menu-board': (p) => [
    rect(5, 2.5, 14, 15, R(2, p, 7)),
    path('M8.5 6.5L15.5 6.5'),
    path('M8.5 10L15.5 10'),
    path('M8.5 13.5L12 13.5'),
    path('M7 17.5L5 21.5'),
    path('M17 17.5L19 21.5'),
  ],
  'menu-stand': (p) => [
    poly(
      [
        [5.5, 3.5],
        [18.5, 3.5],
        [21, 13.5],
        [3, 13.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9 7L15 7'),
    path('M8.5 10L15.5 10'),
    path('M12 13.5L12 20.5'),
    path('M7.5 20.5L16.5 20.5'),
  ],
  'bill-folder': (p) => [
    path('M7.5 8L7.5 3L9 4.2L10.5 3L12 4.2L13.5 3L15 4.2L16.5 3L16.5 8'),
    rect(4.5, 8, 15, 13, R(2, p, 6.5)),
    path('M12 11.5L12 17.5'),
    path(
      'M14.5 12.5C14 11.8 13.1 11.5 12 11.5C10.6 11.5 9.7 12.1 9.7 13C9.7 15.2 14.5 13.8 14.5 16C14.5 16.9 13.5 17.5 12 17.5C10.9 17.5 10 17.2 9.5 16.5',
    ),
  ],
  'gravy-boat': () => [
    path('M2.5 5.5C5 7.5 7 8.5 10 8.5L17.5 8.5C17.5 13 14.5 15.5 10.5 15.5C6 15.5 3.5 11.5 2.5 5.5Z'),
    path('M17.5 9C19.5 8 21.5 8.5 21.5 10.5S19 13.5 16 13'),
    path('M10.5 15.5L10.5 18.5'),
    path('M7 18.5L14 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  placemat: P(4, ['pop'], pop(1, [12, 12], 0.15)),
  tablecloth: P(5, ['lift'], lift(ALL, [12, 19.5], 0.8)),
  'table-number': P(4, ['swing'], swing(ALL, [12, 20.5], 5)),
  'reservation-sign': P(3, ['rattle'], rattle(ALL, [12, 19], 0.8)),
  'menu-board': P(6, ['swing'], swing(ALL, [12, 2.5], 5)),
  'menu-stand': P(5, ['swing'], swing(ALL, [12, 20.5], 5)),
  'bill-folder': P(4, ['lift'], lift(0, [12, 8], 1)),
  'gravy-boat': P(4, ['swing'], swing(ALL, [12, 18.5], 8)),
}
