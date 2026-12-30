// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  nutmeg: 'produce',
  tomatillo: 'produce',
  'prickly-pear': 'produce',
}

export const recipes: Record<string, Recipe> = {
  nutmeg: () => [
    path('M12 3C16.5 3 19 7.5 19 12S16.5 21 12 21S5 16.5 5 12S7.5 3 12 3Z'),
    path('M12 21c-1-4-4-5-4-9s3-5 3-9'),
    path('M12 21c1-5 5-6 4-11'),
    path('M8.31 14.06C11.5 14 13.5 12 16 12.88'),
  ],
  tomatillo: (p) => [
    path('M12 3.5C17 5.5 21 9 21 13C21 15 20 16 18.21 16.41M12 3.5C7 5.5 3 9 3 13C3 15 4 16 5.79 16.41'),
    round(12, 14.5, 6.5, p),
    path('M12 3.5L12 8'),
    path('M12 3.5C14.5 5.5 16.5 8 16.35 9.67M12 3.5C9.5 5.5 7.5 8 7.65 9.67'),
  ],
  'prickly-pear': () => [
    path(
      'M8.5 6.5C6 8 5 11 5.5 14.5C6.1 18.8 8.8 21.5 12 21.5S17.9 18.8 18.5 14.5C19 11 18 8 15.5 6.5C13.5 7.8 10.5 7.8 8.5 6.5Z',
    ),
    path('M8.5 6.5C9.5 2.5 14.5 2.5 15.5 6.5'),
    path('M9 12L10 11'),
    path('M14 13L15 12'),
    path('M10 17L11 16'),
    path('M14 18L15 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  nutmeg: P(4, ['swing'], swing(ALL, [12, 12], 8)),
  tomatillo: P(4, ['swing'], swing(ALL, [12, 3.5], 6)),
  'prickly-pear': P(6, ['pop'], pop(ALL, [12, 12.5], 0.08)),
}
