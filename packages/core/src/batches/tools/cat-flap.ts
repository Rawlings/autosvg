// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cat-flap': 'tools',
  'cat-tunnel': 'tools',
  'feather-wand': 'tools',
  'toy-mouse': 'tools',
  'squeaky-toy': 'tools',
  'dog-sweater': 'tools',
  'dog-bandana': 'tools',
  'pet-bowl-stand': 'tools',
  'kibble-bag': 'tools',
  'pet-food-can': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'cat-flap': (p) => [
    rect(4, 2.5, 16, 19, R(2, p, 8)),
    rect(7, 8.5, 10, 10, R(3, p, 5)),
    path('M9.5 18.5L9.5 12L11.5 13.5L12.5 13.5L14.5 12L14.5 18.5'),
    dot(11, 16),
    dot(13, 16),
    dot(12, 5.5),
  ],
  'cat-tunnel': () => [
    path('M7 7L16 7C18.5 7 20.5 10 20.5 13.5S18.5 20 16 20L7 20'),
    path('M7 7C9.5 7 11 10 11 13.5S9.5 20 7 20S3 17 3 13.5S4.5 7 7 7Z'),
    path('M15.5 7L15.5 20'),
    dot(6, 13.5),
    dot(8, 13.5),
    path('M19.16 8.89C21.5 8 20 6.5 20 5.5S20 3.5 21.5 3.5'),
  ],
  'feather-wand': () => [
    path('M3 19.5L11 4.5'),
    path('M11 4.5C14 3 16 5.5 15.5 9.5'),
    path('M15.5 9.5C19 9.5 22 13.5 21 19.5C19 19.5 17.5 19 16.5 17.5L18 17C14.5 15.5 13.5 11.5 15.5 9.5Z'),
    path('M15.5 9.5L19 16'),
  ],
  'toy-mouse': () => [
    path('M3 17C4 11 8 8 13 8C17.5 8 19.5 11.5 21.5 15C22 16 21.3 17 20 17Z'),
    path('M11.49 8.1C11.5 4.2 17.5 4.7 16.64 8.96'),
    dot(17.5, 13.5),
    path('M3 17C1.5 19.5 4 21.5 7 20S12 19.5 14 20.5'),
    path('M7 9.91L7 6.13M5 5C5.8 3.5 8.2 3.5 9 5C8.2 6.5 5.8 6.5 5 5Z'),
  ],
  'squeaky-toy': () => [
    path(
      'M7.5 14L16.5 14C16.5 12 17.7 11 19 11S21.5 12 21.5 13.5C21.5 14.5 21 15 20.5 15.5C21 16 21.5 16.5 21.5 17.5C21.5 19 20.3 20 19 20S16.5 19 16.5 17L7.5 17C7.5 19 6.3 20 5 20S2.5 19 2.5 17.5C2.5 16.5 3 16 3.5 15.5C3 15 2.5 14.5 2.5 13.5C2.5 12 3.7 11 5 11S7.5 12 7.5 14Z',
    ),
    path('M12 9.5L12 4.5'),
    path('M8 9.5L5.5 6.5'),
    path('M16 9.5L18.5 6.5'),
  ],
  'dog-sweater': () => [
    path('M9 3L15 3L15 6L21.5 9L19.5 13.5L17.5 12.5L17.5 21L6.5 21L6.5 12.5L4.5 13.5L2.5 9L9 6Z'),
    path('M9 6L15 6'),
    path(
      'M10.5 13C9.5 12.2 8.5 13.4 9.3 14.2C8.5 15 9.5 16.2 10.5 15.4L13.5 15.4C14.5 16.2 15.5 15 14.7 14.2C15.5 13.4 14.5 12.2 13.5 13Z',
    ),
    path('M6.5 18.5L17.5 18.5'),
  ],
  'dog-bandana': (p) => [
    path('M4 7C8 9 16 9 20 7L13 19.5C12.5 20.3 11.5 20.3 11 19.5Z'),
    path('M4 7L3 3.5C7 6 17 6 21 3.5L20 7'),
    round(9.5, 11.5, 0.5, p),
    dot(12, 10.5),
    dot(14.5, 11.5),
    path('M10.5 14.5C10.5 12 13.5 12 13.5 14.5Z'),
  ],
  'pet-bowl-stand': () => [
    path('M4 5.5L10.5 5.5L9.5 9L5 9ZM13.5 5.5L20 5.5L19 9L14.5 9Z'),
    path('M2.5 9L21.5 9'),
    path('M4.5 9L3.5 18.5'),
    path('M19.5 9L20.5 18.5'),
    path('M4 14.5L20 14.5'),
  ],
  'kibble-bag': (p) => [
    path('M6 7L18 7L19.5 19C19.7 20.2 18.9 21 17.7 21L6.3 21C5.1 21 4.3 20.2 4.5 19Z'),
    path('M6 7L5.5 3L7.7 4.2L9.8 3L12 4.2L14.2 3L16.3 4.2L18.5 3L18 7'),
    round(12, 15.5, 2, p),
    dot(9, 12.5),
    dot(12, 11),
    dot(15, 12.5),
  ],
  'pet-food-can': () => [
    path('M5 6.5L5 17.5C5 19.2 8 20.5 12 20.5S19 19.2 19 17.5L19 6.5'),
    path('M5 6.5C5 4.8 8 3.5 12 3.5S19 4.8 19 6.5S16 9.5 12 9.5S5 8.2 5 6.5Z'),
    path('M15 14.5C13.5 11.5 10 11.5 8.5 14L7 12.5L7 16.5L8.5 15C10 17.5 13.5 17.5 15 14.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cat-flap': P(6, ['rattle'], rattle([2, 3, 4], [12, 18.5], 0.8)),
  'cat-tunnel': P(6, ['swing'], swing(5, [19, 9], 8)),
  'feather-wand': P(4, ['swing'], swing([1, 2, 3], [11, 4.5], 8)),
  'toy-mouse': P(5, ['rattle'], rattle(ALL, [12.11, 20.52], 0.8)),
  'squeaky-toy': P(4, ['pop'], pop(0, [12, 15.5], 0.1)),
  'dog-sweater': P(4, ['lift'], lift(ALL, [12, 3], 1)),
  'dog-bandana': P(6, ['swing'], swing(ALL, [12, 3.5], 6)),
  'pet-bowl-stand': P(5, ['press'], press(0, [12, 9], 1)),
  'kibble-bag': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'pet-food-can': P(3, ['lift'], lift(ALL, [12, 20.5], 1)),
}
