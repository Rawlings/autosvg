// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  checkweigher: 'industry',
  'quality-stamp': 'industry',
  'reject-bin': 'industry',
  'parts-bin': 'industry',
  'bin-rack': 'industry',
  'tool-shadow-board': 'industry',
  'kanban-board': 'industry',
  'punch-clock': 'industry',
  'time-card': 'industry',
  locker: 'industry',
}

export const recipes: Record<string, Recipe> = {
  checkweigher: (p) => [
    rect(2.5, 11, 19, 4, R(2, p, 2)),
    rect(8, 3.5, 8, 7.5, R(1, p, 3.75)),
    path('M12 15L12 16.5'),
    rect(7, 16.5, 10, 4.5, R(1, p, 2.25)),
    path('M10.5 18.75L13.5 18.75'),
    path('M5 13L5 13M19 13L19 13'),
  ],
  'quality-stamp': (p) => [
    path(
      'M10 12C10 10 10.8 9.2 10.8 7.8C9.8 7.2 9.2 6.3 9.2 5.2C9.2 3.5 10.4 2.5 12 2.5S14.8 3.5 14.8 5.2C14.8 6.3 14.2 7.2 13.2 7.8C13.2 9.2 14 10 14 12',
    ),
    rect(5, 12, 14, 4, R(1.5, p, 2)),
    pline(
      [
        [8, 20],
        [10.5, 22],
        [16, 18.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'reject-bin': (p) => [
    poly(
      [
        [5, 9.5],
        [19, 9.5],
        [17.5, 21],
        [6.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M3 9.5L21 9.5'),
    path('M9.5 13l5 5M14.5 13l-5 5'),
    poly(
      [
        [10.8, 1.94],
        [14.56, 3.3],
        [13.2, 7.06],
        [9.44, 5.7],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
  ],
  'parts-bin': (p) => [
    rect(3.5, 7, 17, 13.5, R(2, p, 6.75)),
    pline(
      [
        [7, 7],
        [7, 11],
        [9, 13],
        [15, 13],
        [17, 11],
        [17, 7],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    rect(9, 16, 6, 2.5, R(0.75, p, 1.25)),
    round(10, 9.5, 1.5, p),
    round(13.5, 4.5, 2, p),
  ],
  'bin-rack': () => [
    path('M3 2.5v19M21 2.5v19'),
    path('M3 11h18M3 20h18'),
    path('M5.5 6h5.5v5H6.5zM13 6h5.5l-1 5H13z'),
    path('M5.5 15h5.5v5H6.5zM13 15h5.5l-1 5H13z'),
  ],
  'tool-shadow-board': (p) => [
    rect(2.5, 3, 19, 18, R(2, p, 9)),
    rect(5.5, 6.5, 6, 3, R(0.75, p, 1.5)),
    path('M8.5 9.5L8.5 17.5'),
    path(
      'M14.5 6.5C13.5 7.1 13 8 13 9C13 10.3 13.8 11.3 15 11.8L15 17.5L17 17.5L17 11.8C18.2 11.3 19 10.3 19 9C19 8 18.5 7.1 17.5 6.5L17.5 9L14.5 9Z',
    ),
  ],
  'kanban-board': (p) => [
    rect(2.5, 3.5, 19, 17, R(2, p, 8.5)),
    path('M2.5 8L21.5 8'),
    rect(5.5, 11, 3, 6.5, R(0.75, p, 1.5)),
    rect(10.5, 11, 3, 3.5, R(0.75, p, 1.5)),
    rect(15.5, 11, 3, 5, R(0.75, p, 1.5)),
  ],
  'punch-clock': (p) => [
    rect(4, 7, 16, 14.5, R(2.5, p, 7.25)),
    round(12, 14.5, 4, p),
    path('M12 12.5L12 14.5L13.5 14.5'),
    pline(
      [
        [8, 7],
        [8, 2.5],
        [16, 2.5],
        [16, 7],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'time-card': (p) => [
    poly(
      [
        [5, 5],
        [8, 2.5],
        [19, 2.5],
        [19, 21.5],
        [5, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8.5 7L15.5 7'),
    path('M5 11L19 11'),
    path('M12 11v10.5M5 16h14'),
    dot(8.5, 13.5),
    dot(15.5, 19),
  ],
  locker: (p) => [
    rect(6, 2.5, 12, 17.5, R(1.5, p, 6)),
    path('M9.5 6h5M9.5 8.5h5'),
    path('M15 12L15 14.5'),
    path('M8 20v2M16 20v2'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  checkweigher: P(6, ['press'], press(1, [12, 11], 1)),
  'quality-stamp': P(3, ['press'], press([0, 1], [12, 2.5], 1.5)),
  'reject-bin': P(4, ['lift'], lift(3, [12, 4.5], -2)),
  'parts-bin': P(5, ['lift'], lift(4, [13.5, 4.5], -1)),
  'bin-rack': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'tool-shadow-board': P(4, ['rattle'], swing([1, 2], [8.5, 6], 6)),
  'kanban-board': P(5, ['lift'], lift(3, [12, 12.75], -1)),
  'punch-clock': P(4, ['press'], press(3, [12, 7], 2)),
  'time-card': P(6, ['press'], press(ALL, [12, 21.5], 1)),
  locker: P(4, ['rattle'], rattle(2, [15, 13.25], 1)),
}
