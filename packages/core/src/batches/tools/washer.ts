// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  washer: 'tools',
}

export const recipes: Record<string, Recipe> = {
  washer: () => [
    path('M3 10C3 7 7 5 12 5s9 2 9 5s-4 5-9 5s-9-2-9-5z'),
    path('M8.5 10C8.5 9 10 8.2 12 8.2S15.5 9 15.5 10S14 11.8 12 11.8S8.5 11 8.5 10Z'),
    path('M3 10L3 13.5C3 16.5 7 18.5 12 18.5S21 16.5 21 13.5L21 10'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  washer: P(3, ['bounce'], lift(ALL, [12, 18.5], 1)),
}
