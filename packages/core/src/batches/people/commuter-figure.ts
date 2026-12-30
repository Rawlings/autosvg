// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pulse } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'commuter-figure': 'people',
}

export const recipes: Record<string, Recipe> = {
  'commuter-figure': (p) => [
    round(8.5, 4.5, 2, p),
    path('M8.5 8.5L7 14L10 17L10.5 21.5'),
    path('M7 14L3.5 21.5'),
    path('M8.5 8.5L4.5 11L4.5 14.5M8.5 8.5L11.5 12L17 11.5'),
    rect(14, 14.5, 7, 5.5, R(1, p, 2.75)),
    path('M15.75 14.5L15.75 11.5L19.25 11.5L19.25 14.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'commuter-figure': P(
    6,
    ['lift'],
    lift(ALL, [12.25, 12], 1),
    on([4, 5], [17.5, 11.5], pulse(1, { t: 0.3, w: 0.6, r: 8 })),
  ),
}
