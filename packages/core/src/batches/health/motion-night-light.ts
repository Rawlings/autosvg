// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, on, P, type PoseSpec, ramp, withStates } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'motion-night-light': 'health',
}

export const recipes: Record<string, Recipe> = {
  'motion-night-light': (p) => [
    path('M7.5 12C7.5 5.5 16.5 5.5 16.5 12v7.5c0 1.2-.8 2-2 2h-5c-1.2 0-2-.8-2-2z'),
    path('M7.5 12L16.5 12'),
    round(12, 16.5, 1.5, p),
    path('M4.5 13C3.2 15 3.2 17.5 4.5 19.5'),
    path('M19.5 13C20.8 15 20.8 17.5 19.5 19.5'),
    path('M12 2.5L12 4'),
    path('M5 5L6.5 6.5'),
    path('M19 5L17.5 6.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'motion-night-light': withStates(
    P(8, ['glow', 'off'], flicker([5, 6, 7], [12, 10]), on([5, 6, 7], ramp(2, { a: -1 }))),
    ['off'],
  ),
}
