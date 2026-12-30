// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dry-cleaning-hanger': 'industry',
  'pressing-table': 'industry',
  'clothes-conveyor': 'industry',
  'laundry-press': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'dry-cleaning-hanger': (p) => [
    path('M12 10.41C12 8 14.5 8 14.5 6A2.5 2.5 0 0 0 9.5 6'),
    pline(
      [
        [5, 17],
        [12, 10],
        [19, 17],
      ],
      [0, 1, 0],
      p,
    ),
    rect(3, 17, 18, 4, R(2, p, 2)),
  ],
  'pressing-table': (p) => [
    rect(2.5, 12, 19, 3.5, R(1.75, p, 1.75)),
    path('M6 15.5L6 20'),
    path('M18 15.5L18 20'),
    path('M6 9C6 5.5 9.5 4 13 4L15.5 4L17.5 9Z'),
  ],
  'clothes-conveyor': (p) => [
    rect(2.5, 3, 19, 3.5, R(1.75, p, 1.75)),
    path('M7 6.5L7 9'),
    path('M17 6.5L17 9'),
    path('M7 9L2.5 12.5L4 15l1-.7V20h4v-5.7l1 .7l1.5-2.5z'),
    path('M17 9L12.5 12.5L14 15L15 14.3L15 20L19 20L19 14.3L20 15L21.5 12.5Z'),
  ],
  'laundry-press': (p) => [
    rect(3, 13, 18, 3.5, R(1.75, p, 1.75)),
    path('M4 9C4 5 13 2.5 18 4.5L17.5 7.5C13 7.5 8 8.5 4 9Z'),
    path('M17.5 7.5L19.5 13'),
    path('M8 16.5L7 21'),
    path('M16 16.5L17 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dry-cleaning-hanger': P(3, ['swing'], swing(ALL, [12, 4], 6)),
  'pressing-table': P(4, ['press'], press(3, [11.75, 9], 1)),
  'clothes-conveyor': P(5, ['rattle'], swing([2, 3], [7, 9], 5), swing(4, [17, 9], 5)),
  'laundry-press': P(5, ['press'], press(1, [11, 9], 1.5)),
}
