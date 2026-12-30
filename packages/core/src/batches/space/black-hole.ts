// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'black-hole': 'space',
  'neutron-star': 'space',
}

export const recipes: Record<string, Recipe> = {
  'black-hole': (p) => [
    round(12, 11.5, 3.5, p),
    path('M5.54 14.14C5 8.5 8 4.5 12 4.5S19 8.5 18.46 14.14'),
    path('M7 13.8C4.3 14.3 2.5 15.3 2.5 16.5C2.5 18.4 6.8 20 12 20S21.5 18.4 21.5 16.5C21.5 15.3 19.7 14.3 17 13.8'),
  ],
  'neutron-star': (p) => [
    round(12, 12, 4, p),
    path('M13.5 8.3L16.5 3'),
    path('M15.7 10.5L21 7.5'),
    path('M10.5 15.7L7.5 21'),
    path('M8.3 13.5L3 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'black-hole': P(3, ['pulse'], pop(0, [12, 11.5], 0.15)),
  'neutron-star': P(5, ['pulse'], pop(ALL, [12, 12], 0.08)),
}
