// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'data-center': 'computing',
  mainframe: 'computing',
  'tape-library': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'data-center': (p) => [
    rect(3, 3.5, 7.5, 17, R(1.5, p, 3.75)),
    rect(13.5, 3.5, 7.5, 17, R(1.5, p, 3.75)),
    path('M5.5 8L8 8'),
    path('M16 8L18.5 8'),
    path('M5.5 12L8 12'),
    path('M16 12L18.5 12'),
  ],
  mainframe: (p) => [
    rect(3.5, 3, 17, 18, R(2, p, 8.5)),
    round(8.5, 8.5, 2.5, p),
    round(15.5, 8.5, 2.5, p),
    path('M3.5 14L20.5 14'),
    path('M7 17.5L13 17.5'),
    dot(16.5, 17.5),
  ],
  'tape-library': (p) => [
    rect(3, 3, 18, 8, R(2, p, 4)),
    rect(3, 13, 18, 8, R(2, p, 4)),
    round(8.5, 7, 1.5, p),
    round(15.5, 7, 1.5, p),
    round(8.5, 17, 1.5, p),
    round(15.5, 17, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'data-center': P(6, ['blink'], pop([2, 3], [12, 8], 0.15)),
  mainframe: P(6, ['spin'], swing(1, [8.5, 8.5], 30), swing(2, [15.5, 8.5], 30)),
  'tape-library': P(6, ['slide'], lift([1, 4, 5], [12, 17], 0.9)),
}
