// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  spotlight: 'play',
  'cinema-seat': 'play',
  carousel: 'play',
  'roller-coaster': 'play',
}

export const recipes: Record<string, Recipe> = {
  spotlight: () => [
    path('M3 3L11 3'),
    path('M7 3L7 4.5'),
    path('M5 9C5 6.2 5.9 4.5 7 4.5L7.5 4.5C10 5 11 6 11.5 8L6.5 11C5.5 10.5 5 10 5 9Z'),
    path('M11.5 8L20.5 16.5'),
    path('M6.5 11L9 19'),
    path('M9 19C9 17.6 11.6 16.5 14.8 16.5S20.5 17.6 20.5 19S18 21.5 14.8 21.5S9 20.4 9 19Z'),
  ],
  'cinema-seat': (p) => [
    path('M6 12.5L6 7A4 4 0 0 1 10 3L11 3A4 4 0 0 1 15 7L15 12.5'),
    rect(2.5, 11.5, 3.5, 7, R(1.5, p, 1.75)),
    rect(15, 11.5, 3.5, 7, R(1.5, p, 1.75)),
    rect(6, 13.5, 9, 3.5, R(1, p, 1.75)),
    path('M10.5 17L10.5 21'),
    path('M7.5 21L13.5 21'),
    poly(
      [
        [17.5, 5.5],
        [21.5, 5.5],
        [20.8, 10],
        [18.2, 10],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M19.5 5.5L20.3 3'),
  ],
  carousel: () => [
    path('M3 8.5C7 7.5 10 6 12 3.5C14 6 17 7.5 21 8.5'),
    path('M3 8.5C3 10.5 7.5 10.5 7.5 8.5C7.5 10.5 12 10.5 12 8.5C12 10.5 16.5 10.5 16.5 8.5C16.5 10.5 21 10.5 21 8.5'),
    path('M12 8.5L12 20.5'),
    path(
      'M7.5 14.5L14 14.5L15 12L17.5 13.5L16 14.5L16 17L17 18.5M7.5 14.5L7.5 17L6.5 18.5M7.5 14.5C6.5 14.5 5.7 15.1 5.5 16',
    ),
    path('M4 20.5L20 20.5'),
  ],
  'roller-coaster': (p) => [
    path(
      'M2.5 16.5C7.5 16.5 13.5 14 13.5 9C13.5 6.5 11.5 4.5 9 4.5S4.5 6.5 4.5 9C4.5 14 10.5 16 15 15S19 9.5 21.5 9.5',
    ),
    path('M4 16.5L4 20.5'),
    path('M9.5 14.87L9.5 20.5'),
    path('M16 14.71L16 20.5'),
    path('M20.5 9.8L20.5 20.5'),
    poly(
      [
        [15.58, 5.03],
        [20.75, 3.14],
        [21.95, 6.43],
        [16.78, 8.31],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  spotlight: P(6, ['swing'], swing([1, 2, 3, 4], [7, 3], 6)),
  'cinema-seat': P(8, ['press'], press(3, [10.5, 15], 0.8)),
  carousel: P(5, ['bounce'], lift(3, [12, 15], 1.2)),
  'roller-coaster': P(6, ['lift'], lift(5, [18.77, 5.73], 1)),
}
