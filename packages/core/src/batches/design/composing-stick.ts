// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, stagger, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'composing-stick': 'design',
  loupe: 'design',
}

export const recipes: Record<string, Recipe> = {
  'composing-stick': (p) => [
    path('M2.5 6.5L5 6.5L5 14.5L21.5 14.5L21.5 18L2.5 18Z'),
    rect(7.5, 8, 3.5, 6.5, R(0.5, p, 1.75)),
    rect(11, 8, 3.5, 6.5, R(0.5, p, 1.75)),
    rect(14.5, 8, 3.5, 6.5, R(0.5, p, 1.75)),
  ],
  loupe: (p) => [
    round(9, 15, 6.5, p),
    round(9, 15, 3, p),
    path('M13.6 10.4L16 5.5C17 3.5 19 2.5 20.5 4S21.3 7.8 19.3 9L14.82 12.09'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'composing-stick': P(4, ['lift'], ...stagger([1, 2, 3], { x: 0, y: -1 })),
  loupe: P(3, ['swing'], swing(2, [14, 11], 10)),
}
