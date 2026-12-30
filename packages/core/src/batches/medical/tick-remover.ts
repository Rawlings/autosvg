// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tick-remover': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'tick-remover': (p) => [
    round(12, 7, 3, p),
    path('M9.5 5.5L6.5 3.5'),
    path('M14.5 5.5L17.5 3.5'),
    path('M9.5 8.5L6.5 9.5'),
    path('M14.5 8.5L17.5 9.5'),
    path('M6.5 12.5C6.5 16 9 17 12 17S17.5 16 17.5 12.5'),
    path('M12 17L12 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tick-remover': P(7, ['lift'], lift([0, 1, 2, 3, 4], [12, 6.75], 1)),
}
