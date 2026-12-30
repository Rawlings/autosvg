// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'yoga-mat': 'health',
  whistle: 'health',
}

export const recipes: Record<string, Recipe> = {
  'yoga-mat': () => [
    path(
      'M9 6C5.5 6 2.75 8.8 2.75 12.25C2.75 15.7 5.5 18.5 9 18.5L21.5 18.5L21.5 15L14.6 15C15 14.2 15.25 13.2 15.25 12.25C15.25 8.8 12.5 6 9 6Z',
    ),
    path('M14.6 15C13.5 15.5 12 15.1 11.5 14C12.3 12 11 9.5 9 9.5C7.3 9.5 6 10.8 6 12.25C6 13.7 7.1 14.8 8.5 14.8'),
  ],
  whistle: (p) => [
    round(9, 14.5, 6, p),
    path('M9 8.5L21 8.5L21 13L14.79 13'),
    round(9, 14.5, 2, p),
    path('M8 5L6.5 3M12 5L13.5 3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'yoga-mat': P(2, ['roll'], rattle(ALL, [2.75, 12.25], 1)),
  whistle: P(4, ['blow'], rattle([0, 1, 2], [12, 14.5], 1)),
}
