// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hobo-bag': 'fashion',
  'money-clip': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'hobo-bag': (p) => [
    path('M3 9.5C5.5 13.5 8.5 15 12 15S18.5 13.5 21 9.5C22.5 16 20 21.5 12 21.5S1.5 16 3 9.5Z'),
    path('M3 9.5C7 9 6.5 2.5 12 2.5S17 9 21 9.5'),
    round(12, 18, 1, p),
  ],
  'money-clip': (p) => [
    path(
      'M8.5 7L4 7A1 1 0 0 0 3 8L3 17A1 1 0 0 0 4 18L8.65 18M15.5 7L20 7A1 1 0 0 1 21 8L21 17A1 1 0 0 1 20 18L15.35 18',
    ),
    rect(8.5, 4, 7, 16, R(3, p, 3.5)),
    path('M12 7.5L12 14'),
    round(6, 12.5, 1, p),
    round(18, 12.5, 1, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hobo-bag': P(3, ['swing'], swing(ALL, [12, 2.5], 6)),
  'money-clip': P(5, ['press'], press([1, 2], [12, 12], 1)),
}
