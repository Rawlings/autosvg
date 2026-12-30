// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'spare-wheel': 'transport',
  hubcap: 'transport',
  'leaf-spring': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'spare-wheel': (p) => [
    round(12, 12, 9, p),
    round(12, 12, 5, p),
    round(12, 12, 1.5, p),
    path('M8.5 12L10.5 12'),
    path('M13.5 12L15.5 12'),
  ],
  hubcap: (p) => [
    round(12, 12, 9, p),
    round(12, 12, 2.5, p),
    path('M12 5.5L12 7M18.2 10L16.8 10.5M15.8 17.3L14.9 16.1M8.2 17.3L9.1 16.1M5.8 10L7.2 10.5'),
  ],
  'leaf-spring': (p) => [
    round(4.5, 7.5, 2, p),
    round(19.5, 7.5, 2, p),
    path('M5.89 8.8C9.25 11.8 14.75 11.8 18.11 8.8'),
    path('M6.5 12.5C9.7 15.1 14.3 15.1 17.5 12.5'),
    round(12, 17, 2.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'spare-wheel': P(5, ['roll'], swing(ALL, [12, 12], 20)),
  hubcap: P(3, ['spin'], swing(ALL, [12, 12], 30)),
  'leaf-spring': P(5, ['bounce'], press([0, 1, 2, 3], [12, 9.97], 1)),
}
