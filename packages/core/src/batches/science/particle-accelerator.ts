// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, stagger } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'particle-accelerator': 'science',
  'particle-collision': 'science',
  tokamak: 'science',
  cyclotron: 'science',
  'superconductor-levitation': 'science',
  'maxwell-wheel': 'science',
}

export const recipes: Record<string, Recipe> = {
  'particle-accelerator': (p) => [
    round(12, 12, 9, p),
    round(12, 12, 5.5, p),
    path('M9 3.5L9 7.5M15 3.5L15 7.5M9 16.5L9 20.5M15 16.5L15 20.5'),
    path('M17.5 12L21 12'),
    dot(12, 12),
  ],
  'particle-collision': (p) => [
    round(12, 12, 2.5, p),
    path('M3 3L8 8'),
    path('M21 21L16 16'),
    path('M4.5 8L8 8L8 4.5'),
    path('M19.5 16L16 16L16 19.5'),
    path('M14.5 9.5L19 5M9.5 14.5L5 19'),
  ],
  tokamak: () => [
    path('M2.5 12C2.5 7.9 6.8 5 12 5S21.5 7.9 21.5 12S17.2 19 12 19S2.5 16.1 2.5 12Z'),
    path('M8 11C8 12.4 9.8 13.5 12 13.5S16 12.4 16 11'),
    path('M8.92 12.6C9.5 11.6 10.6 11 12 11S14.5 11.6 15.08 12.6'),
    path('M7 6C4.5 9.5 4.5 14.5 7 18'),
    path('M17 6C19.5 9.5 19.5 14.5 17 18'),
  ],
  cyclotron: () => [
    path('M10 4.5A7.5 7.5 0 0 0 10 19.5Z'),
    path('M14 4.5A7.5 7.5 0 0 1 14 19.5Z'),
    path('M12 12C13 12 13 14 11.5 14S9 11.5 11 10S16.5 9.5 16.5 12.5'),
  ],
  'superconductor-levitation': (p) => [
    rect(7, 4, 10, 5, R(1, p, 2.5)),
    rect(3.5, 15.5, 17, 5, R(1.5, p, 2.5)),
    path('M8 11.5L8 13'),
    path('M12 11.5L12 13'),
    path('M16 11.5L16 13'),
    path('M3.5 5L3.5 8M20.5 5L20.5 8'),
  ],
  'maxwell-wheel': (p) => [
    path('M4 2.5L20 2.5'),
    path('M6 2.5L10.34 13.39'),
    path('M18 2.5L13.66 13.39'),
    round(12, 14.5, 7, p),
    round(12, 14.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'particle-accelerator': P(5, ['flicker'], pop(4, [12, 12], 0.5)),
  'particle-collision': P(6, ['pop'], pop([0, 5], [12, 12], 0.12)),
  tokamak: P(5, ['flicker'], pop(ALL, [12, 12], 0.06)),
  cyclotron: P(3, ['flicker'], pop(2, [13.19, 11.66], 0.12)),
  'superconductor-levitation': P(6, ['hover'], lift(0, [12, 6.5], 1), ...stagger([2, 3, 4], { x: 0, y: 1 })),
  'maxwell-wheel': P(5, ['spin'], lift([3, 4], [12, 14.5], 1)),
}
