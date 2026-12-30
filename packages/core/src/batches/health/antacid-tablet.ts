// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'antacid-tablet': 'health',
}

export const recipes: Record<string, Recipe> = {
  'antacid-tablet': (p) => [
    path('M3 15.5C3 13.5 7 12 12 12S21 13.5 21 15.5S17 19 12 19S3 17.5 3 15.5Z'),
    path('M3 15.5L3 18C3 20 7 21.5 12 21.5S21 20 21 18L21 15.5'),
    round(8, 7.5, 2, p),
    round(14.5, 4.5, 2, p),
    dot(16, 9),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'antacid-tablet': P(5, ['lift'], lift([2, 3, 4], [11.25, 6], 1.2)),
}
