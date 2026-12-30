// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'probiotic-bottle': 'health',
  'water-intake-glass': 'health',
  'incontinence-pad': 'health',
}

export const recipes: Record<string, Recipe> = {
  'probiotic-bottle': (p) => [
    rect(7, 2.5, 10, 3.5, R(1, p, 1.75)),
    path('M8 6C8 7.5 5 8 5 10.5L5 19C5 20.5 6 21.5 7.5 21.5L16.5 21.5C18 21.5 19 20.5 19 19L19 10.5C19 8 16 7.5 16 6'),
    poly(
      [
        [7.58, 15.16],
        [14.13, 10.57],
        [16.42, 13.84],
        [9.87, 18.43],
      ],
      [2, 2, 2, 2],
      p,
    ),
    dot(8.5, 18),
    dot(15.5, 11),
  ],
  'water-intake-glass': () => [
    path('M5 3L19 3L17.2 19.5C17 20.7 16.2 21.5 15 21.5L9 21.5C7.8 21.5 7 20.7 6.8 19.5Z'),
    path('M5.88 11C8.2 9.5 10.2 9.5 12 11S15.8 12.5 18.12 11'),
    path('M9 15L11 15'),
    path('M9 18L11 18'),
  ],
  'incontinence-pad': () => [
    path(
      'M12 2.5C15.5 2.5 18 4.5 18 7.5C18 9.5 16.5 10.3 16.5 12S18 14.5 18 16.5C18 19.5 15.5 21.5 12 21.5S6 19.5 6 16.5C6 14.5 7.5 13.7 7.5 12S6 9.5 6 7.5C6 4.5 8.5 2.5 12 2.5Z',
    ),
    path(
      'M12 7C13.5 7 14.5 8.2 14.5 9.5L14.5 14.5C14.5 15.8 13.5 17 12 17S9.5 15.8 9.5 14.5L9.5 9.5C9.5 8.2 10.5 7 12 7Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'probiotic-bottle': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'water-intake-glass': P(4, ['rattle'], rattle(1, [12, 11], 1)),
  'incontinence-pad': P(2, ['press'], press(ALL, [12, 12], 1)),
}
