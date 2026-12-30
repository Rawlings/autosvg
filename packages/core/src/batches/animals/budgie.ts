// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  budgie: 'animals',
}

export const recipes: Record<string, Recipe> = {
  budgie: () => [
    path('M9 7C9 1.5 17 1.5 17 7.5C17 12 13.8 14.6 10.5 17L5 21C5 18 5.5 16 7 14C8.5 12 9 10 9 7Z'),
    path('M16.4 5C19.9 5 19.9 9.5 16.78 9.45'),
    path('M11 10.5C14.5 11 14.5 15 11.38 16.35'),
    dot(13.5, 6),
    path('M5 19L18 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  budgie: P(5, ['chirp'], swing([0, 1, 2, 3], [12, 17.5], 8)),
}
