// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'miner-helmet': 'safety',
  'cap-lamp': 'safety',
  'gas-detector': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'miner-helmet': (p) => [
    path('M5 17L5 14.5A7 7 0 0 1 19 14.5L19 17'),
    rect(3, 17, 18, 3.5, R(1.5, p, 1.75)),
    round(12, 12.5, 2.5, p),
    path('M12 3.5L12 5'),
    path('M4.5 6L6 7.5'),
    path('M19.5 6L18 7.5'),
  ],
  'cap-lamp': (p) => [
    round(10.5, 8.5, 4.5, p),
    round(10.5, 8.5, 1.5, p),
    path('M15 8.5c2.5 0 3 2 3 5V15'),
    rect(14.5, 15, 7, 6, R(2, p, 3)),
    path('M3 4L4.5 5.2'),
    path('M2.5 8.5L4 8.5'),
    path('M3 13L4.5 11.8'),
  ],
  'gas-detector': (p) => [
    rect(6, 8.5, 12, 13, R(2.5, p, 6)),
    rect(9, 11.5, 6, 4.5, R(1, p, 2.25)),
    dot(9.5, 19),
    dot(14.5, 19),
    path('M7.5 4.5c1.5-2 3-2 4.5 0s3 2 4.5 0'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'miner-helmet': P(6, ['shine'], pop([3, 4, 5], [12, 12.5], 0.15)),
  'cap-lamp': P(7, ['shine'], pop([4, 5, 6], [10.5, 8.5], 0.12)),
  'gas-detector': P(5, ['alert'], rattle(ALL, [12, 12.25], 0.8)),
}
