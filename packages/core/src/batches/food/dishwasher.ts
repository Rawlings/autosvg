// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  dishwasher: 'food',
  ham: 'food',
}

export const recipes: Record<string, Recipe> = {
  dishwasher: (p) => [
    rect(4, 3, 16, 18, R(2.5, p, 8)),
    path('M4 8L20 8'),
    dot(7.5, 5.5),
    path('M13 5.5L16.5 5.5'),
    path('M9 11.5C10 12.7 10.5 13.5 10.5 14.3A1.5 1.5 0 0 1 7.5 14.3C7.5 13.5 8 12.7 9 11.5Z'),
    path('M15 11.5C16 12.7 16.5 13.5 16.5 14.3A1.5 1.5 0 0 1 13.5 14.3C13.5 13.5 14 12.7 15 11.5Z'),
    path('M7.5 18.5L16.5 18.5'),
  ],
  ham: () => [
    path('M3.5 18C3.5 11.5 7 8 12 8S20.5 11.5 20.5 18Z'),
    path('M2.5 20.5L21.5 20.5'),
    path('M14.55 8.34L16.5 5.5C15.5 4 17 2.8 18 4C19.5 3.7 19.8 5.6 18.5 6L16.76 9.36'),
    path('M6 13.5L10.5 18'),
    path('M8.64 8.62L17.5 18'),
    path('M6 18L14 10'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  dishwasher: P(7, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  ham: P(6, ['lift'], lift(ALL, [12, 20.5], 1)),
}
