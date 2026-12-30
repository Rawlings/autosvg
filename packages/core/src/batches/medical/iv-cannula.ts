// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'iv-cannula': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'iv-cannula': (p) => [
    path('M2.5 12.5L9 12.5'),
    rect(9, 10, 8, 5, R(1, p, 2.5)),
    rect(17, 11, 4.5, 3, R(0.5, p, 1.5)),
    path('M11 10L11 7.5A2 2 0 0 1 15 7.5L15 10'),
    path('M11 15L8 19L18 19L15 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'iv-cannula': P(5, ['slide'], press(0, [5.75, 12.5], 1.5)),
}
