// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'smoker-cabinet': 'appliances',
  'meat-scale': 'appliances',
  'cold-room': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'smoker-cabinet': (p) => [
    rect(5, 6.5, 14, 13, R(2, p, 6.5)),
    rect(8, 9.5, 8, 7, R(1, p, 3.5)),
    path('M10 4.5C9 3.8 11 3.2 10 2.5M14 4.5C13 3.8 15 3.2 14 2.5'),
    path('M7 19.5L7 21.5'),
    path('M17 19.5L17 21.5'),
    path('M8 13L16 13'),
  ],
  'meat-scale': (p) => [
    rect(4, 12, 16, 7.5, R(2, p, 3.75)),
    path('M12 12L12 9.5'),
    path('M3 9.5L21 9.5'),
    path('M7.5 9.5C6.5 5.5 10.5 3.5 13.5 4.5S17.5 7 16.5 9.5'),
    rect(8, 14.5, 8, 2.5, R(1, p, 1.25)),
  ],
  'cold-room': (p) => [
    rect(4, 2.5, 16, 19, R(1.5, p, 8)),
    rect(6.5, 5, 11, 16.5, R(0.5, p, 5.5)),
    path('M12 8L12 15'),
    path('M9 9.75L15 13.25'),
    path('M15 9.75L9 13.25'),
    path('M8.5 18L11 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'smoker-cabinet': P(6, ['flicker'], flicker(2, [12, 4.5])),
  'meat-scale': P(5, ['press'], press([1, 2, 3], [12, 8.12], 0.9)),
  'cold-room': P(6, ['swing'], swing([2, 3, 4], [12, 11.5], 45)),
}
