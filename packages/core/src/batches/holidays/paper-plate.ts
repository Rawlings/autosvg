// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'paper-plate': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'paper-plate': (p) => [
    path(
      'M20.80 12.00Q21.94 14.27 19.93 15.82Q19.97 18.36 17.49 18.88Q16.43 21.19 13.96 20.58Q12.00 22.20 10.04 20.58Q7.57 21.19 6.51 18.88Q4.03 18.36 4.07 15.82Q2.06 14.27 3.20 12.00Q2.06 9.73 4.07 8.18Q4.03 5.64 6.51 5.12Q7.57 2.81 10.04 3.42Q12.00 1.80 13.96 3.42Q16.43 2.81 17.49 5.12Q19.97 5.64 19.93 8.18Q21.94 9.73 20.80 12.00z',
    ),
    round(12, 12, 5.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'paper-plate': P(2, ['pop'], pop(ALL, [12, 12], 0.1)),
}
