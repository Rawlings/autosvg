// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bronchial-tree': 'medical',
  alveoli: 'medical',
  trachea: 'medical',
  spirometer: 'medical',
  nebulizer: 'medical',
  'nebulizer-mask': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'bronchial-tree': () => [
    path('M12 2.5L12 10.5L8 14.5L8 18.5M12 10.5L16 14.5L16 18.5'),
    path('M8 14.5L5.5 14.5M16 14.5L18.5 14.5'),
    path('M9 6C5 7 2.5 13 2.5 18.5C2.5 21.5 5.5 21.5 9 20M15 6C19 7 21.5 13 21.5 18.5C21.5 21.5 18.5 21.5 15 20'),
  ],
  alveoli: () => [
    path(
      'M8.5 11C8 8 11.5 6.5 13.5 8.5C15.5 6.5 20 8 19 11.5C22 12.5 22 17 19 18C19.5 21 15.5 22.8 13.5 20.5C11 22.7 7 21 8 18C5 17.5 5 12.5 8.5 11Z',
    ),
    path('M8.5 11L3 5.5M13.5 8.5L6 2.5'),
    path('M13.5 8.5L13.5 12.5C13.5 14 11.5 15 11.5 15M13.5 12.5C13.5 14 15.5 15.5 15.5 15.5'),
  ],
  trachea: () => [
    path('M9 2.5L15 2.5L15 13.5L21 19L18.5 21.5L12 15.5L5.5 21.5L3 19L9 13.5Z'),
    path('M9 6L15 6'),
    path('M9 9.5L15 9.5'),
    path('M9 13L15 13'),
  ],
  spirometer: (p) => [
    rect(5, 8.5, 14, 13, R(3, p, 6.5)),
    rect(6, 2.5, 12, 4, R(1, p, 2)),
    path('M12 6.5L12 8.5'),
    rect(7.5, 11, 9, 7, R(1, p, 3.5)),
    path('M9.5 16L11 13L13 14.5L14.5 13.5'),
  ],
  nebulizer: (p) => [
    rect(2.5, 11.5, 10.5, 9, R(2, p, 4.5)),
    round(8, 16, 2, p),
    path('M8 11.5C8 5 17 20 17 12'),
    poly(
      [
        [13.5, 6.5],
        [20.5, 6.5],
        [19, 12],
        [15, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [17, 6.5],
        [17, 3.5],
        [21.5, 3.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'nebulizer-mask': (p) => [
    path(
      'M12 2.5C9 2.5 6.5 8 5 11.5C4 14 5.5 16 8 15.5C10 15 14 15 16 15.5C18.5 16 20 14 19 11.5C17.5 8 15 2.5 12 2.5Z',
    ),
    rect(9.5, 17, 5, 4.5, R(1, p, 2.25)),
    path('M12 15.13L12 17'),
    path('M5.2 11L2.5 9M18.8 11L21.5 9'),
    dot(12, 9),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bronchial-tree': P(3, ['pulse'], pop(2, [12, 13.49], 0.06)),
  alveoli: P(3, ['pulse'], pop([0, 2], [13.53, 14.57], 0.08)),
  trachea: P(4, ['pulse'], pop(ALL, [12, 2.5], 0.06)),
  spirometer: P(5, ['press'], press(1, [12, 6.5], 0.8)),
  nebulizer: P(5, ['boil'], rattle([0, 1], [7.75, 20.5], 0.8)),
  'nebulizer-mask': P(5, ['pulse'], pop(1, [12, 17], 0.1)),
}
