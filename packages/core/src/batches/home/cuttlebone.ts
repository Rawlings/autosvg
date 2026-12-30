// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  cuttlebone: 'home',
}

export const recipes: Record<string, Recipe> = {
  cuttlebone: () => [
    path('M12 2.5C16 5 18 9.5 18 14S15.5 21.5 12 21.5S6 18.5 6 14S8 5 12 2.5Z'),
    path('M8.5 11.5C10.5 9.5 13.5 11.5 15.5 9.5'),
    path('M8.5 16C10.5 14 13.5 16 15.5 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  cuttlebone: P(3, ['lift'], lift(ALL, [12, 21.5], 1)),
}
