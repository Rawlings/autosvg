// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  suit: 'fashion',
  tuxedo: 'fashion',
  blouse: 'fashion',
  'polo-shirt': 'fashion',
  'tank-top': 'fashion',
  swimsuit: 'fashion',
  bikini: 'fashion',
  pajamas: 'fashion',
  apron: 'fashion',
  raincoat: 'fashion',
}

export const recipes: Record<string, Recipe> = {
  suit: () => [
    path('M8.5 3L4 5L2.5 19L6 19L6 12L6 21L18 21L18 12L18 19L21.5 19L20 5L15.5 3L12 13Z'),
    path('M10.5 3.5L13.5 3.5L12 6L13.5 10.5L12 13L10.5 10.5L12 6Z'),
  ],
  tuxedo: () => [
    path('M8 3L4 5.5L2.5 21L21.5 21L20 5.5L16 3L12 16Z'),
    path('M12 6L9 4.5L9 7.5L12 6L15 4.5L15 7.5Z'),
    dot(12, 18.5),
  ],
  blouse: () => [
    path(
      'M9 4C5 4 2.5 6 2.5 9C2.5 11 4.5 12 7 11L8.5 10.5C8.5 13.5 8.5 14.5 7 16L6 20C10 21 14 21 18 20L17 16C15.5 14.5 15.5 13.5 15.5 10.5L17 11C19.5 12 21.5 11 21.5 9C21.5 6 19 4 15 4C14 7 10 7 9 4Z',
    ),
    path('M7 16L17 16'),
  ],
  'polo-shirt': () => [
    path('M8.5 3.5L2.75 6.5L5.25 10.5L8 9L8 21L16 21L16 9L18.75 10.5L21.25 6.5L15.5 3.5Z'),
    path('M8.5 3.5L9.5 7.5L12 5L14.5 7.5L15.5 3.5'),
    path('M12 5L12 11'),
  ],
  'tank-top': () => [path('M7 3L7 7C7 9 6 10 5 11L5 21L19 21L19 11C18 10 17 9 17 7L17 3L14.5 3C14.5 9 9.5 9 9.5 3Z')],
  swimsuit: () => [
    path(
      'M7.5 3L7.5 8C7.5 10 8.5 11 8.5 13C8.5 14 8 15 7 16C9 17 10.5 19 10.5 21L13.5 21C13.5 19 15 17 17 16C16 15 15.5 14 15.5 13C15.5 11 16.5 10 16.5 8L16.5 3C15 10 9 10 7.5 3Z',
    ),
  ],
  bikini: () => [
    path('M4 10c0-3 2-5 3-6 2 2 4 4 4 6-2 1-5 1-7 0z'),
    path('M13 10c0-2 2-4 4-6 1 1 3 3 3 6-2 1-5 1-7 0z'),
    path('M10.86 9L13.14 9'),
    path('M5 14.5C9 15.5 15 15.5 19 14.5C18 17.5 15 18.5 13.5 20.5L10.5 20.5C9 18.5 6 17.5 5 14.5Z'),
  ],
  pajamas: () => [
    path('M9 3L4.5 5L3 13L6.5 13L8 9L8 12L16 12L16 9L17.5 13L21 13L19.5 5L15 3L12 7Z'),
    path('M8 14L16 14L17 21L13.5 21L12 17.5L10.5 21L7 21Z'),
    dot(12, 9.5),
  ],
  apron: () => [
    path('M9 7L9 5.5C9 1.5 15 1.5 15 5.5L15 7'),
    path('M9 7L15 7C15 10 16 11.5 18 12.5L17 21L7 21L6 12.5C8 11.5 9 10 9 7Z'),
    path('M9.5 15L14.5 15L14.5 16.5C14.5 19.5 9.5 19.5 9.5 16.5Z'),
    path('M6 12.5L3 12.5'),
    path('M18 12.5L21 12.5'),
  ],
  raincoat: () => [
    path('M9 8C8 2 16 2 15 8L19 10L21 18L17.5 18L17 14L18.5 21L5.5 21L7 14L6.5 18L3 18L5 10Z'),
    path('M12 9L12 21'),
    dot(14.5, 12),
    dot(14.5, 15.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  suit: P(2, ['press'], press(ALL, [12, 21], 1)),
  tuxedo: P(3, ['press'], press(ALL, [12, 21], 1)),
  blouse: P(2, ['pop'], pop(ALL, [12, 12.38], 0.1)),
  'polo-shirt': P(3, ['pop'], pop(ALL, [12, 12.25], 0.1)),
  'tank-top': P(1, ['pop'], pop(ALL, [12, 12], 0.1)),
  swimsuit: P(1, ['swing'], swing(ALL, [12, 3], 6)),
  bikini: P(4, ['swing'], swing(ALL, [12, 4], 5)),
  pajamas: P(3, ['swing'], swing(ALL, [12, 3], 5)),
  apron: P(5, ['swing'], swing(ALL, [12, 2.5], 5)),
  raincoat: P(4, ['swing'], swing(ALL, [12, 3.5], 4)),
}
