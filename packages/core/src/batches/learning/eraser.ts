// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  eraser: 'learning',
  highlighter: 'learning',
  'fountain-pen': 'learning',
  'glue-stick': 'learning',
  stapler: 'learning',
  textbook: 'learning',
}

export const recipes: Record<string, Recipe> = {
  eraser: () => [
    path('M4 14.5L13 5.5C13.8 4.7 15 4.7 15.8 5.5L19.5 9.2C20.3 10 20.3 11.2 19.5 12L12 19.5L9 19.5L4 14.5Z'),
    path('M8.5 10L15 16.5'),
    path('M12 19.5L20 19.5'),
  ],
  highlighter: (p) => [
    poly(
      [
        [8.5, 11.5],
        [16.5, 3.5],
        [19.5, 6.5],
        [11.5, 14.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [8.5, 11.5],
        [11.5, 14.5],
        [9.5, 16.5],
        [5.5, 16.5],
        [6.5, 13.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M4.5 20L14.5 20'),
    path('M14.5 5.5L17.5 8.5'),
  ],
  'fountain-pen': (p) => [
    path('M12 21L6.5 11.5L9 6L15 6L17.5 11.5Z'),
    path('M12 21L12 13'),
    round(12, 11.5, 1.5, p),
    path('M8 3L16 3'),
  ],
  'glue-stick': (p) => [
    rect(4, 8, 9, 10, R(1, p, 4.5)),
    rect(5, 18, 7, 2.5, R(0.8, p, 1.25)),
    path('M5.5 8L5.5 5.5C5.5 2.5 11.5 2.5 11.5 5.5L11.5 8'),
    path('M4 12L13 12'),
    rect(15.5, 13.5, 4.5, 7, R(1, p, 2.25)),
  ],
  stapler: (p) => [
    path('M3.5 13L3.5 11C3.5 10 4.3 9 5.5 8.8L18 6C19.5 5.7 20.5 6.7 20.5 8L20.5 11Z'),
    path('M3 19L21 19'),
    path('M19 11.17L19 19'),
    pline(
      [
        [6, 12.71],
        [6, 15.5],
        [9, 15.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  textbook: (p) => [
    path('M5 19L5 5A2 2 0 0 1 7 3L19 3L19 18L7 18A1.5 1.5 0 0 0 7 21L19 21L19 18'),
    rect(8.5, 6.5, 7, 4, R(1, p, 2)),
    path('M8.5 14L13 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  eraser: P(3, ['rattle'], rattle([0, 1], [12.05, 12.2], 1)),
  highlighter: P(4, ['lift'], lift([0, 1, 3], [12.39, 10.21], 1.5)),
  'fountain-pen': P(4, ['press'], press(ALL, [12, 21], 1)),
  'glue-stick': P(5, ['lift'], lift(4, [17.75, 17], 1.5)),
  stapler: P(4, ['press'], press([0, 3], [20.5, 5.95], 1.5)),
  textbook: P(3, ['lift'], lift(ALL, [12, 12], 1.5)),
}
