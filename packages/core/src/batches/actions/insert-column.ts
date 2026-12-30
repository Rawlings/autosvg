// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'insert-column': 'actions',
  'insert-row': 'actions',
  'freeze-panes': 'actions',
  'pivot-table': 'actions',
  'sort-alphabetical': 'actions',
}

export const recipes: Record<string, Recipe> = {
  'insert-column': (p) => [
    rect(3.5, 3.5, 7, 17, R(1.5, p, 3.5)),
    path('M3.5 9.2L10.5 9.2'),
    path('M3.5 14.8L10.5 14.8'),
    path('M14 12L21 12'),
    path('M17.5 8.5L17.5 15.5'),
  ],
  'insert-row': (p) => [
    rect(3.5, 3.5, 17, 7, R(1.5, p, 3.5)),
    path('M9.2 3.5L9.2 10.5'),
    path('M14.8 3.5L14.8 10.5'),
    path('M8.5 17.5L15.5 17.5'),
    path('M12 14L12 21'),
  ],
  'freeze-panes': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    path('M3 9L21 9'),
    path('M9 3L9 21'),
    path('M15 11.8L15 18.2'),
    path('M12.2 13.4L17.8 16.6'),
    path('M17.8 13.4L12.2 16.6'),
  ],
  'pivot-table': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    path('M3 8.5L21 8.5'),
    path('M8.5 3L8.5 21'),
    path('M12.5 17c3 0 4.5-1.5 4.5-4.5'),
    pline(
      [
        [15, 14],
        [17, 12],
        [19, 14],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [14, 15],
        [12, 17],
        [14, 19],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'sort-alphabetical': (p) => [
    path('M3.5 10L7 3.5L10.5 10'),
    path('M4.88 7.5L9.12 7.5'),
    path('M4 14L10 14L4 20.5L10 20.5'),
    path('M17 4L17 19.59'),
    pline(
      [
        [13.5, 16.5],
        [17, 20],
        [20.5, 16.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'insert-column': P(5, ['pop'], pop([3, 4], [17.5, 12], 0.2)),
  'insert-row': P(5, ['pop'], pop([3, 4], [12, 17.5], 0.2)),
  'freeze-panes': P(6, ['swing'], swing([3, 4, 5], [15, 15], 30)),
  'pivot-table': P(6, ['rattle'], rattle([3, 4, 5], [15.71, 15.71], 1)),
  'sort-alphabetical': P(5, ['press'], press([3, 4], [17, 11.79], 1)),
}
