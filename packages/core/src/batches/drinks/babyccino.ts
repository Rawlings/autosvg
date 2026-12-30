// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  babyccino: 'drinks',
}

export const recipes: Record<string, Recipe> = {
  babyccino: () => [
    path('M5 12L17 12C17 16.5 15 18.5 11 18.5C7 18.5 5 16.5 5 12z'),
    path('M17 13C21 12.5 21 17.5 15.7 16.71'),
    path('M6 12C5.5 9.5 7.5 8.5 9 9C9.5 6.5 13 6.5 13.5 9C15.5 8.5 16.5 10 16 12'),
    path('M11.2 5.2C9.5 3.8 10 2.5 11.2 3.3C12.4 2.5 12.9 3.8 11.2 5.2Z'),
    path('M4 21L18 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  babyccino: P(5, ['pop'], pop(3, [11, 4], 0.2)),
}
