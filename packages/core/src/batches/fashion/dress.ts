// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  dress: 'fashion',
  skirt: 'fashion',
  trousers: 'fashion',
  shorts: 'fashion',
  jeans: 'fashion',
  jacket: 'fashion',
  coat: 'fashion',
  hoodie: 'fashion',
  sweater: 'fashion',
  vest: 'fashion',
}

export const recipes: Record<string, Recipe> = {
  dress: () => [path('M9 3L9 6C9 7.5 10 9 10 10.5L5 20L19 20L14 10.5C14 9 15 7.5 15 6L15 3C14 5 10 5 9 3Z')],
  skirt: () => [
    path('M8 4h8v3H8z'),
    path('M8 7L4 19c4 2 12 2 16 0L16 7'),
    path('M10.5 10L9.5 18.5'),
    path('M13.5 10L14.5 18.5'),
  ],
  trousers: (p) => [
    poly(
      [
        [6, 3],
        [18, 3],
        [19.5, 21],
        [14, 21],
        [12, 10],
        [10, 21],
        [4.5, 21],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M5.75 6L18.25 6'),
  ],
  shorts: (p) => [
    poly(
      [
        [5, 6],
        [19, 6],
        [21, 18],
        [13.5, 18],
        [12, 12],
        [10.5, 18],
        [3, 18],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M4.5 9L19.5 9'),
  ],
  jeans: (p) => [
    poly(
      [
        [6, 3],
        [18, 3],
        [19.5, 21],
        [14, 21],
        [12, 10],
        [10, 21],
        [4.5, 21],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M5.75 5.95C8.3 6 9.3 7 9.3 9L5.5 9'),
    path('M18.25 5.95C15.7 6 14.7 7 14.7 9L18.5 9'),
    path('M12 3L12 10'),
  ],
  jacket: () => [
    path('M9 3.5L4 6L2.5 18L6 18L6 11L6 20.5L18 20.5L18 11L18 18L21.5 18L20 6L15 3.5'),
    path('M9 3.5L12 10L15 3.5Z'),
    path('M12 10L12 20.5'),
  ],
  coat: () => [
    path('M9 3L5 5L3 17L6.5 17L7 10L5.5 21L18.5 21L17 10L17.5 17L21 17L19 5L15 3L12 9Z'),
    path('M12 9L12 21'),
    path('M6.75 13.5L17.25 13.5'),
  ],
  hoodie: () => [
    path(
      'M8.5 9C6.5 4.5 9 2.5 12 2.5S17.5 4.5 15.5 9L19.5 10L21.5 19L18 19L18 14.5L18 21L6 21L6 14.5L6 19L2.5 19L4.5 10Z',
    ),
    path('M8.5 9L12 12L15.5 9'),
    path('M10 12.5L10 15'),
    path('M14 12.5L14 15'),
  ],
  sweater: () => [
    path('M8.5 4L4 6.5L2.5 18L6 18L6 11L6 20L18 20L18 11L18 18L21.5 18L20 6.5L15.5 4C15 7 9 7 8.5 4Z'),
    path('M6 17L18 17'),
  ],
  vest: () => [
    path('M8 3L5.5 4C5.5 8 6 9.5 5 11L5 19L8 21L12 18L16 21L19 19L19 11C18 9.5 18.5 8 18.5 4L16 3L12 12Z'),
    path('M12 12L12 18'),
    path('M7 16L9 16'),
    path('M15 16L17 16'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  dress: P(1, ['swing'], swing(ALL, [12, 3], 6)),
  skirt: P(4, ['swing'], swing(ALL, [12, 4], 6)),
  trousers: P(2, ['swing'], swing(ALL, [12, 3], 5)),
  shorts: P(2, ['swing'], swing(ALL, [12, 6], 5)),
  jeans: P(4, ['swing'], swing(ALL, [12, 3], 5)),
  jacket: P(3, ['press'], press(ALL, [12, 20.5], 1)),
  coat: P(3, ['swing'], swing(ALL, [12, 3], 4)),
  hoodie: P(4, ['pop'], pop(ALL, [12, 11.75], 0.1)),
  sweater: P(2, ['pop'], pop(ALL, [12, 12], 0.1)),
  vest: P(4, ['press'], press(ALL, [12, 21], 1)),
}
