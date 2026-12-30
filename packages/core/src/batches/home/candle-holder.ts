// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'candle-holder': 'home',
  'hurricane-lamp': 'home',
  'patio-umbrella': 'home',
}

export const recipes: Record<string, Recipe> = {
  'candle-holder': (p) => [
    path('M11 2.5C12.3 4 13 5 13 6A2 2 0 0 1 9 6C9 5 9.7 4 11 2.5Z'),
    rect(8.5, 10, 5, 7, R(1, p, 2.5)),
    path('M3.5 17L18.5 17C18.5 19.3 15.5 21 11 21S3.5 19.3 3.5 17Z'),
    path('M18.5 17C21.5 17 22 12.5 19 12.5C17 12.5 16.5 15 18 17'),
  ],
  'hurricane-lamp': (p) => [
    path('M8 3C8 6 5.5 8 5.5 12C5.5 15 6.7 17 8 18L16 18C17.3 17 18.5 15 18.5 12C18.5 8 16 6 16 3Z'),
    rect(6, 18, 12, 3, R(1, p, 1.5)),
    path('M12 7.5C13.4 9.2 14 10.2 14 11.2A2 2 0 0 1 10 11.2C10 10.2 10.6 9.2 12 7.5Z'),
    path('M12 13.2L12 18'),
  ],
  'patio-umbrella': () => [
    path('M2.5 10.5C3.5 6 7.5 3 12 3S20.5 6 21.5 10.5Z'),
    path('M12 10.5L12 21'),
    path('M7 15.5L17 15.5'),
    path('M8.5 21L15.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'candle-holder': P(4, ['pop'], flicker(0, [11, 8])),
  'hurricane-lamp': P(4, ['pop'], flicker(2, [12, 13.2])),
  'patio-umbrella': P(4, ['swing'], swing(0, [12, 10.5], 7)),
}
