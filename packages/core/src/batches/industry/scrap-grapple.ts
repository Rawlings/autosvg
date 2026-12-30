// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'scrap-grapple': 'industry',
  'car-crusher': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'scrap-grapple': (p) => [
    path('M12 2.5L12 6'),
    rect(8.5, 6, 7, 4, R(1.5, p, 2)),
    path('M9.17 9.75C4 11.5 2 16 5 21'),
    path('M14.83 9.75C20 11.5 22 16 19 21'),
    path('M12 10C12 14 11.5 16 10 18.5'),
  ],
  'car-crusher': (p) => [
    rect(3, 3, 18, 4, R(1, p, 2)),
    path('M5 7L5 12'),
    path('M19 7L19 12'),
    path('M5 17L5 14.5L8 14.5L10 11.5L14 11.5L16 14.5L19 14.5L19 17Z'),
    rect(3, 19, 18, 2.5, R(1, p, 1.25)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'scrap-grapple': P(5, ['grab'], swing(2, [9, 10], 8), swing(3, [15, 10], -8)),
  'car-crusher': P(5, ['crush'], press([0, 1, 2], [12, 3], 1.5)),
}
