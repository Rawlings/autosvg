// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'nasal-spray': 'health',
  'air-purifier': 'health',
  'allergy-pollen': 'health',
  'tissue-box': 'health',
  'sneezing-face': 'health',
}

export const recipes: Record<string, Recipe> = {
  'nasal-spray': (p) => [
    path('M6.5 21.5L6.5 14.5A3 3 0 0 1 9.5 11.5L12.5 11.5A3 3 0 0 1 15.5 14.5L15.5 21.5Z'),
    rect(8.5, 9, 5, 2.5, R(0.5, p, 1.25)),
    path('M9.5 9L10.2 3L11.8 3L12.5 9'),
    path('M7 9L15 9'),
    dot(15.5, 3.5),
    dot(17.5, 6),
  ],
  'air-purifier': (p) => [
    rect(6.5, 9.5, 11, 12, R(2.5, p, 5.5)),
    path('M9.5 13L14.5 13'),
    path('M9.5 16L14.5 16'),
    path('M9 6.5C8 5 10 4 9 2.5M12 6.5C11 5 13 4 12 2.5M15 6.5C14 5 16 4 15 2.5'),
  ],
  'allergy-pollen': (p) => [
    path(
      'M9 11C8 6.5 14 6.5 13 11.5C17 9 19 14.5 14.5 15.5C18 18.5 13 22 11 18C10.5 22.5 4.5 21.5 6.5 17.5C2 18.5 1 13 5.5 13.5C2.5 10 8 7.5 9 11Z',
    ),
    round(10, 14, 1.5, p),
    dot(17.5, 4),
    dot(20.5, 8),
    dot(14, 3),
  ],
  'tissue-box': (p) => [
    rect(3, 12.5, 18, 9, R(2.5, p, 4.5)),
    path('M8 12.5C8.5 9.5 6 8.5 7 5C9 6.5 11.5 5 12 2.5C13 5.5 15.5 4 17.5 5C15 7 16.5 9.5 16 12.5'),
    path('M3 16L21 16'),
  ],
  'sneezing-face': (p) => [
    round(10.5, 12, 8, p),
    path('M6.5 9L9 10L6.5 11M14.5 9L12 10L14.5 11'),
    round(10.5, 15.5, 2, p),
    path('M20 9L21.5 8M20 12L21.5 12M20 15L21.5 16'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'nasal-spray': P(6, ['press'], press([1, 2, 3], [11, 11.5], 1)),
  'air-purifier': P(4, ['boil'], pop(3, [12, 6.5], 0.12)),
  'allergy-pollen': P(5, ['swing'], swing([0, 1], [9.83, 14.32], 10)),
  'tissue-box': P(3, ['lift'], lift(1, [12.13, 12.5], 1.2)),
  'sneezing-face': P(4, ['rattle'], rattle(ALL, [12, 12], 1)),
}
