// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  thong: 'fashion',
}

export const recipes: Record<string, Recipe> = {
  thong: () => [
    path('M2.5 5.5C8 7.5 16 7.5 21.5 5.5L21.5 8C17 9 13.5 12 13 19L11 19C10.5 12 7 9 2.5 8Z'),
    path('M11 19L13 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  thong: P(2, ['press'], press(ALL, [12, 19], 0.8)),
}
