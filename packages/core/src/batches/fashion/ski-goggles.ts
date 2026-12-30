// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ski-goggles': 'fashion',
  'ski-glove': 'fashion',
  'ski-pole': 'fashion',
  'neck-warmer': 'fashion',
  'rain-poncho': 'fashion',
  'sun-shirt': 'fashion',
  'cycling-jersey': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'ski-goggles': () => [
    path(
      'M7 7L17 7C19.5 7 20 9.5 20 12S18.5 17 16 17C14 17 13.5 14.5 12 14.5S10 17 8 17C5.5 17 4 14.5 4 12S4.5 7 7 7Z',
    ),
    path('M2.5 11.5L4 11.5'),
    path('M20 11.5L21.5 11.5'),
    path('M7.5 11.5L10.5 10'),
  ],
  'ski-glove': (p) => [
    path(
      'M10.5 16.44L10.5 5.5C10.5 3.7 13.5 3.7 13.5 5.5L13.5 4C13.5 2.2 16.5 2.2 16.5 4L16.5 5.5C16.5 3.7 19.5 3.7 19.5 5.5L19.5 16.44',
    ),
    path('M10.5 13.5L7.7 10.5C6.2 9 4.2 10.8 5.2 12.5L10.5 19'),
    rect(10.5, 16, 9, 5, R(1.5, p, 2.5)),
    path('M13.5 5.5L13.5 10.5'),
    path('M16.5 5.5L16.5 10.5'),
  ],
  'ski-pole': (p) => [
    rect(5.5, 2.5, 3, 6, R(1.5, p, 1.5)),
    path('M7 8.5L7 21.5'),
    path('M4.5 18L9.5 18'),
    rect(15.5, 2.5, 3, 6, R(1.5, p, 1.5)),
    path('M17 8.5L17 21.5'),
    path('M14.5 18L19.5 18'),
  ],
  'neck-warmer': () => [
    path('M6.5 5C6.5 3.6 9 2.5 12 2.5S17.5 3.6 17.5 5S15 7.5 12 7.5S6.5 6.4 6.5 5Z'),
    path('M6.5 5L6.5 12C6.5 14.5 4.5 17 4 19C8 22.3 16 22.3 20 19C19.5 17 17.5 14.5 17.5 12L17.5 5'),
    path('M6.5 11.5C9.5 13.5 14.5 13.5 17.5 11.5'),
    path('M5.5 15.5C9 18 15 18 18.5 15.5'),
  ],
  'rain-poncho': () => [
    path('M7.5 9C7.5 5 9.5 2.5 12 2.5S16.5 5 16.5 9L20.5 20C15 22 9 22 3.5 20Z'),
    path('M12 5.5C13.7 5.5 14.8 7 14.8 9S13.5 12.5 12 12.5S9.2 11 9.2 9S10.3 5.5 12 5.5Z'),
    path('M12 12.5L12 21.5'),
    path('M4.5 3.5L3.5 6'),
    path('M20.5 3.5L19.5 6'),
  ],
  'sun-shirt': (p) => [
    path('M9 3.5L4.5 5.5L2.5 17.5L6 18L7 11L7 21.5L17 21.5L17 11L18 18L21.5 17.5L19.5 5.5L15 3.5C14.5 6 9.5 6 9 3.5Z'),
    round(12, 13.5, 2, p),
    dot(12, 9.5),
    dot(12, 17.5),
    dot(9, 13.5),
    dot(15, 13.5),
  ],
  'cycling-jersey': () => [
    path('M9 3L4 6L2.5 12L6.5 13L7 11L7 21L17 21L17 11L17.5 13L21.5 12L20 6L15 3L12 5.5Z'),
    path('M12 5.5L12 12.5'),
    path('M7 12.5L17 12.5'),
    path('M7 16.5L17 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ski-goggles': P(4, ['lift'], lift(ALL, [12, 12], 1)),
  'ski-glove': P(5, ['swing'], swing(ALL, [15, 21], 8)),
  'ski-pole': P(6, ['swing'], swing([0, 1, 2], [7, 5], 8), swing([3, 4, 5], [17, 5], -8)),
  'neck-warmer': P(4, ['press'], press(ALL, [12, 21.48], 0.8)),
  'rain-poncho': P(5, ['swing'], swing([0, 1, 2], [12, 3], 5)),
  'sun-shirt': P(6, ['lift'], lift(ALL, [12, 3.5], 1)),
  'cycling-jersey': P(4, ['lift'], lift(ALL, [12, 3], 1)),
}
