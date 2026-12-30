// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'textile-loom': 'industry',
  'fabric-cutter': 'industry',
  'cutting-table': 'industry',
  'pattern-hook': 'industry',
  'industrial-sewing-machine': 'industry',
  'dye-drum': 'industry',
  'thread-cone': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'textile-loom': () => [
    path('M3.5 3L3.5 21'),
    path('M20.5 3L20.5 21'),
    path('M3.5 5L20.5 5'),
    rect(3.5, 16, 17, 3, 0),
    path('M8 5v11M12 5v11M16 5v11'),
    path('M5.5 11Q12 7 18.5 11Q12 15 5.5 11Z'),
  ],
  'fabric-cutter': (p) => [
    round(9, 14, 6.5, p),
    round(9, 14, 1.5, p),
    path('M11.06 7.83C13 4 17 2 20 3C22 4 21.5 7 19 8L15.11 11.78'),
  ],
  'cutting-table': (p) => [
    path('M2.5 13L21.5 13'),
    path('M5 13L5 21'),
    path('M19 13L19 21'),
    path('M5 17.5L19 17.5'),
    round(5.5, 4.5, 2, p),
    round(5.5, 9.5, 2, p),
    path('M7.3 5.4L18 10.5'),
    path('M7.3 8.6L18 3.5'),
  ],
  'pattern-hook': (p) => [
    path('M12.5 8.5L12.5 6.5C12.5 5.5 15 5.5 15 4C15 2 10 2 10 4.5'),
    round(12.5, 10, 1.5, p),
    poly(
      [
        [6.5, 11.5],
        [12.5, 11.5],
        [12.5, 21.5],
        [4.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [12.5, 11.5],
        [19.5, 13.5],
        [17.5, 20.5],
        [12.5, 18.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'industrial-sewing-machine': () => [
    path('M4 14L4 6C4 4.8 4.8 4 6 4L18 4C19.2 4 20 4.8 20 6L20 14L16 14L16 9L8 9L8 14Z'),
    path('M2.5 17L21.5 17'),
    path('M6 14L6 17'),
    path('M4 17L4 20.5'),
    path('M20 17L20 20.5'),
  ],
  'dye-drum': (p) => [
    path('M3 12L21 12L21 19C21 20.2 20.2 21 19 21L5 21C3.8 21 3 20.2 3 19Z'),
    path('M3 16Q5.25 14.2 7.5 16T12 16T16.5 16T21 16'),
    round(12, 5.5, 3, p),
    path('M9 5.5L9 12'),
    path('M15 5.5L15 12'),
  ],
  'thread-cone': (p) => [
    poly(
      [
        [9, 3.5],
        [15, 3.5],
        [18, 18],
        [6, 18],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(4, 18, 16, 3, R(1, p, 1.5)),
    path('M8.19 7.44L16.33 9.93'),
    path('M7.26 11.95L17.36 14.93'),
    path('M14.81 3.73C19 3.5 20 5.5 20 9.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'textile-loom': P(6, ['rattle'], rattle(5, [12, 11], 1.5)),
  'fabric-cutter': P(3, ['swing'], swing(0, [9, 14], 10)),
  'cutting-table': P(8, ['press'], press([5, 7], [10.75, 7.5], 0.8)),
  'pattern-hook': P(4, ['swing'], swing(ALL, [12.5, 3.5], 6)),
  'industrial-sewing-machine': P(5, ['press'], press(2, [6, 17], 1.5)),
  'dye-drum': P(5, ['rattle'], rattle(1, [12, 16], 1)),
  'thread-cone': P(5, ['swing'], swing(4, [15, 3.5], 8)),
}
