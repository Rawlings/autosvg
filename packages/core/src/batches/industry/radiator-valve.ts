// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'radiator-valve': 'industry',
  'thermostatic-valve': 'industry',
  'zone-controller': 'industry',
  'cooling-fan-blade': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'radiator-valve': (p) => [
    rect(8, 3.5, 8, 7, R(2, p, 3.5)),
    path('M10.5 5.5L10.5 8.5M13.5 5.5L13.5 8.5'),
    rect(9.5, 10.5, 5, 4, R(0.5, p, 2)),
    rect(6.5, 14.5, 11, 6, R(1.5, p, 3)),
    path('M6.5 17.5L2.5 17.5M17.5 17.5L21.5 17.5'),
  ],
  'thermostatic-valve': (p) => [
    rect(7.5, 2.5, 9, 10, R(4, p, 4.5)),
    path('M7.5 9h9'),
    rect(9.5, 12.5, 5, 3, R(0.5, p, 1.5)),
    path('M2.5 19L21.5 19'),
    path('M8 15.5h8v6H8z'),
  ],
  'zone-controller': (p) => [
    rect(3, 4, 18, 16, R(2.5, p, 8)),
    rect(6, 7, 12, 5, R(1, p, 2.5)),
    round(7.5, 16, 1, p),
    round(12, 16, 1, p),
    round(16.5, 16, 1, p),
  ],
  'cooling-fan-blade': (p) => [
    round(12, 13, 2.5, p),
    path('M11 10.75C8 8.5 9 4.5 12.5 4.5S16.5 8.5 13 10.75'),
    path('M14.45 13.26C17.9 11.79 20.86 14.65 19.11 17.68S13.65 19.15 13.45 14.99'),
    path('M10.55 14.99C10.1 18.71 6.14 19.85 4.39 16.82S5.85 11.35 9.55 13.26'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'radiator-valve': P(5, ['turn'], swing([0, 1], [12, 7], 10)),
  'thermostatic-valve': P(5, ['turn'], swing([0, 1], [12, 7], 10)),
  'zone-controller': P(5, ['press'], press(2, [7.5, 16], 1), press(3, [12, 16], 1)),
  'cooling-fan-blade': P(4, ['turn'], swing(ALL, [12, 13], 40)),
}
