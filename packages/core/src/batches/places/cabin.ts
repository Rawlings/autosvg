// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, press } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  cabin: 'places',
  igloo: 'places',
  yurt: 'places',
  hotel: 'places',
  'school-building': 'places',
  'library-building': 'places',
  'airport-building': 'places',
}

export const recipes: Record<string, Recipe> = {
  cabin: (p) => [
    pline(
      [
        [2.5, 10],
        [12, 3],
        [21.5, 10],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [16, 6],
        [16, 3.5],
        [19, 3.5],
        [19, 8.1],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path(
      'M6.5 10.5C3.5 10.5 3.5 14 6.5 14C3.5 14 3.5 17.5 6.5 17.5C3.5 17.5 3.5 21 6.5 21H17.5C20.5 21 20.5 17.5 17.5 17.5C20.5 17.5 20.5 14 17.5 14C20.5 14 20.5 10.5 17.5 10.5',
    ),
    path('M6.5 14H9.5M14.5 14H17.5M6.5 17.5H9.5M14.5 17.5H17.5'),
    pline(
      [
        [9.5, 21],
        [9.5, 13],
        [14.5, 13],
        [14.5, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  igloo: () => [
    path('M2.5 18.5C2.5 11 6.5 5.5 12 5.5S21.5 11 21.5 18.5C15.5 18.5 8.5 18.5 2.5 18.5Z'),
    path('M8 18.5C8 17.5 8 17 8 16C8 13.8 9.8 12 12 12S16 13.8 16 16C16 17 16 17.5 16 18.5'),
    path('M3.71 12C6 12 10 12 20.29 12'),
    path('M12 5.5L12 12'),
  ],
  yurt: (p) => [
    path('M3 11C7 9.5 9 7.5 12 5C15 7.5 17 9.5 21 11Z'),
    pline(
      [
        [4, 11],
        [4, 20.5],
        [20, 20.5],
        [20, 11],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [10, 20.5],
        [10, 15],
        [14, 15],
        [14, 20.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 5L12 3'),
  ],
  hotel: (p) => [
    pline(
      [
        [5, 21],
        [5, 8],
        [19, 8],
        [19, 21],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M2.5 21L21.5 21'),
    path('M12 2.5L12.8 4.2L14.6 4.4L13.3 5.6L13.7 7.4L12 6.5L10.3 7.4L10.7 5.6L9.4 4.4L11.2 4.2Z'),
    path('M8.5 12L10 12'),
    path('M14 12L15.5 12'),
    pline(
      [
        [10, 21],
        [10, 16.5],
        [14, 16.5],
        [14, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'school-building': (p) => [
    pline(
      [
        [4, 21],
        [4, 13],
        [8, 13],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [20, 21],
        [20, 13],
        [16, 13],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [8, 21],
        [8, 10],
        [12, 7],
        [16, 10],
        [16, 21],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    path('M12 7.25L12 2.5L17 2.5L17 5L12 5'),
    round(12, 13, 1.5, p),
    path('M2.5 21L21.5 21'),
  ],
  'library-building': (p) => [
    poly(
      [
        [2.5, 9],
        [12, 3],
        [21.5, 9],
        [19.5, 9],
        [19.5, 21],
        [4.5, 21],
        [4.5, 9],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path(
      'M12 12.5C10.5 11.5 8.5 11.5 7.5 12L7.5 17C8.5 16.5 10.5 16.5 12 17.5C13.5 16.5 15.5 16.5 16.5 17L16.5 12C15.5 11.5 13.5 11.5 12 12.5Z',
    ),
    path('M12 12.5L12 17.5'),
  ],
  'airport-building': (p) => [
    poly(
      [
        [2.5, 5.5],
        [11, 5.5],
        [9.5, 10.5],
        [4, 10.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7 5.5L7 3'),
    path('M5.5 10.5L5 21'),
    path('M8 10.5L8.5 21'),
    path(
      'M17 3C17.8 3 18.2 4 18.2 5V8L21.5 10V11.5L18.2 10.5V13.5L19.5 14.5V16H14.5V14.5L15.8 13.5V10.5L12.5 11.5V10L15.8 8V5C15.8 4 16.2 3 17 3Z',
    ),
    path('M2.5 21L21.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  cabin: P(5, ['press'], press(ALL, [12, 21], 1)),
  igloo: P(4, ['pop'], pop(ALL, [12, 18.5], 0.08)),
  yurt: P(4, ['press'], press(ALL, [12, 20.5], 1)),
  hotel: P(6, ['pop'], pop(2, [12, 4.95], 0.15)),
  'school-building': P(6, ['flicker'], flicker(3, [12, 4])),
  'library-building': P(3, ['pop'], pop([1, 2], [12, 14.59], 0.12)),
  'airport-building': P(6, ['pop'], pop(0, [6.75, 10.5], 0.12)),
}
