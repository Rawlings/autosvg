// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  camisole: 'fashion',
  'halter-top': 'fashion',
  'tube-top': 'fashion',
  'crop-top': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  camisole: () => [
    path('M7 9C9.5 11 14.5 11 17 9C16.2 13 16.7 16 18.5 20C14.5 21.5 9.5 21.5 5.5 20C7.3 16 7.8 13 7 9Z'),
    path('M7.95 9.61L8.5 2.5'),
    path('M16.05 9.61L15.5 2.5'),
  ],
  'halter-top': () => [
    path('M10 3C10 5.5 11 6.5 12 6.5S14 5.5 14 3L18.5 13L17 20.5C14 21.5 10 21.5 7 20.5L5.5 13Z'),
    path('M6.19 16.5L17.81 16.5'),
  ],
  'tube-top': () => [
    path('M4.5 5.5L19.5 5.5C18 9.5 17.5 12.5 19 18.5C14.5 19.5 9.5 19.5 5 18.5C6.5 12.5 6 9.5 4.5 5.5Z'),
    path('M5.66 9.5L18.34 9.5'),
    path('M8.5 5.5L8.5 9.5M12 5.5L12 9.5M15.5 5.5L15.5 9.5'),
  ],
  'crop-top': () => [
    path('M8.5 3L3 5.5L4.5 10.5L7 9.5L7 14.5L17 14.5L17 9.5L19.5 10.5L21 5.5L15.5 3C15 7 9 7 8.5 3Z'),
    path('M7 12L17 12M9.5 12L9.5 14.5M12 12L12 14.5M14.5 12L14.5 14.5'),
    path('M7.5 17C9 18.5 9 20 7.5 21.5M16.5 17C15 18.5 15 20 16.5 21.5M12 18L12 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  camisole: P(3, ['sway'], swing(ALL, [12, 2.5], 4)),
  'halter-top': P(2, ['sway'], swing(ALL, [12, 3], 4)),
  'tube-top': P(3, ['pop'], pop(ALL, [12, 12.38], 0.1)),
  'crop-top': P(3, ['sway'], swing(ALL, [12, 3], 4)),
}
