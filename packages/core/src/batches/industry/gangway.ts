// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  gangway: 'industry',
}

export const recipes: Record<string, Recipe> = {
  gangway: () => [
    path('M2.5 19L13.5 11'),
    path('M2.5 12L13.5 4'),
    path('M2.5 12L2.5 19'),
    path('M8 8L8 15'),
    path('M13.5 4L13.5 11L21.5 11C21 16 18 19 13.5 20.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  gangway: P(5, ['bounce'], lift(ALL, [12, 20.5], 1)),
}
