// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'eye-shield': 'medical',
  'pet-scanner': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'eye-shield': () => [
    path('M3 13C3 8 7 5.5 12 5.5C17.5 5.5 21 8.5 21 12C21 16 17 18.5 12.5 18.5C10 18.5 9 17 7 17.5C4.5 18 3 16 3 13Z'),
    dot(8, 10.5),
    dot(12, 9.5),
    dot(16, 10.5),
    dot(8.5, 14),
    dot(12.5, 14.5),
    dot(16.5, 14),
  ],
  'pet-scanner': (p) => [
    rect(3, 3, 7.5, 18, R(3.5, p, 3.75)),
    path('M7 16.5L21.5 16.5'),
    path('M17 16.5L17 21'),
    round(19, 12, 2, p),
    path('M10.5 13L15 13'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'eye-shield': P(7, ['pop'], pop(ALL, [12, 12], 0.1)),
  'pet-scanner': P(
    5,
    ['press'],
    on([3, 4], [15.75, 12], pulse(1, { t: 0, w: 0.7, x: -2 })),
    on(1, [21.5, 16.5], pulse(1, { t: 0.2, w: 0.7, x: -1 })),
  ),
}
