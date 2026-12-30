// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'patient-monitor': 'medical',
  'bedside-cabinet': 'medical',
  'overbed-table': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'patient-monitor': (p) => [
    rect(2.5, 3.5, 19, 13.5, R(2.5, p, 6.75)),
    path('M5.5 10.5L7.5 10.5L9 7.5L10.5 13.5L12 10.5L13.5 10.5'),
    path('M16.5 8L18.5 8'),
    path('M16.5 12.5L18.5 12.5'),
    path('M12 17L12 21'),
    path('M8 21L16 21'),
  ],
  'bedside-cabinet': (p) => [
    rect(5, 3, 14, 16, R(2, p, 7)),
    path('M5 9L19 9'),
    path('M10.5 6L13.5 6'),
    path('M9 12.5L9 15.5'),
    path('M7 19L7 21.5'),
    path('M17 19L17 21.5'),
  ],
  'overbed-table': (p) => [
    rect(2.5, 4, 19, 3, R(1, p, 1.5)),
    path('M17.5 7L17.5 17'),
    path('M4.5 17L19.5 17'),
    round(5.5, 19, 1, p),
    round(18.5, 19, 1, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'patient-monitor': P(6, ['pulse'], pop(1, [9.5, 10.5], 0.15)),
  'bedside-cabinet': P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'overbed-table': P(5, ['lift'], lift(0, [12, 5.5], 1.5)),
}
