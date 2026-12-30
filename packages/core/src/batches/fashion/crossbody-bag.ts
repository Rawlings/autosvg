// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'crossbody-bag': 'fashion',
  'bucket-bag': 'fashion',
  satchel: 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'crossbody-bag': (p) => [
    rect(8, 12.5, 12, 8.5, R(2.5, p, 4.25)),
    path('M8 15.5L4 7.5C2.5 4 5 3 7 3.5C11 4.5 16 8.5 18 12.5'),
    path('M8 16L20 16'),
    dot(14, 18.5),
  ],
  'bucket-bag': () => [
    path('M5 9L19 9L17.5 19C17.3 20.5 16.5 21 15 21L9 21C7.5 21 6.7 20.5 6.5 19Z'),
    path('M7 9C7 1.5 17 1.5 17 9'),
    path('M5.6 13L18.4 13'),
    path('M12 13L10 17'),
    path('M12 13L14 17'),
  ],
  satchel: (p) => [
    rect(3, 7.5, 18, 13.5, R(2.5, p, 6.75)),
    path('M8.5 7.5C8.5 2.5 15.5 2.5 15.5 7.5'),
    path('M3 10C3 15 8 15 12 15C16 15 21 15 21 10'),
    rect(6.5, 13.5, 3, 3.5, R(0.8, p, 1.5)),
    rect(14.5, 13.5, 3, 3.5, R(0.8, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'crossbody-bag': P(4, ['swing'], swing(ALL, [11.77, 3.38], 5)),
  'bucket-bag': P(5, ['swing'], swing(ALL, [12, 3.38], 5)),
  satchel: P(5, ['lift'], lift(ALL, [12, 21], 1)),
}
