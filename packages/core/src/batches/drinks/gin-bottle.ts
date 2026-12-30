// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'gin-bottle': 'drinks',
  'rum-bottle': 'drinks',
  'vodka-bottle': 'drinks',
  decanter: 'drinks',
  'liqueur-glass': 'drinks',
  'absinthe-fountain': 'drinks',
  'wine-cooler-bucket': 'drinks',
  'boot-glass': 'drinks',
  'yard-glass': 'drinks',
  mojito: 'drinks',
}

export const recipes: Record<string, Recipe> = {
  'gin-bottle': (p) => [
    path(
      'M10 5.5L14 5.5L14 7C16.5 8 18 9.5 18 12L18 19.5C18 20.5 17 21 16 21L8 21C7 21 6 20.5 6 19.5L6 12C6 9.5 7.5 8 10 7Z',
    ),
    rect(9.5, 2.5, 5, 3, R(1, p, 1.5)),
    round(10.5, 16.5, 1.5, p),
    round(14, 15.5, 1.5, p),
    path('M10.5 15C10.5 12 12.5 11 14.5 11'),
  ],
  'rum-bottle': (p) => [
    path(
      'M10 5.5L14 5.5L14 8.5C17 9.5 19.5 12 19.5 15.5C19.5 17.8 18.5 19.8 17 21L7 21C5.5 19.8 4.5 17.8 4.5 15.5C4.5 12 7 9.5 10 8.5Z',
    ),
    rect(9.5, 2.5, 5, 3, R(1, p, 1.5)),
    path('M9.5 13L14.5 18'),
    path('M14.5 13L9.5 18'),
  ],
  'vodka-bottle': (p) => [
    path(
      'M10.5 6L13.5 6L13.5 8C15.5 8.5 16.5 9.5 16.5 11L16.5 20C16.5 20.8 16 21.5 15 21.5L9 21.5C8 21.5 7.5 20.8 7.5 20L7.5 11C7.5 9.5 8.5 8.5 10.5 8Z',
    ),
    rect(10, 2.5, 4, 3.5, R(1, p, 1.75)),
    path('M12 12L12 18'),
    path('M9.5 13.5L14.5 16.5'),
    path('M9.5 16.5L14.5 13.5'),
  ],
  decanter: (p) => [
    path('M10 7L14 7L14 10C14 12 20 13.5 20 17.5C20 19.5 18.5 21 17 21L7 21C5.5 21 4 19.5 4 17.5C4 13.5 10 12 10 10Z'),
    poly(
      [
        [9.5, 4.5],
        [12, 2.5],
        [14.5, 4.5],
        [12, 7],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M4.33 16L19.67 16'),
  ],
  'liqueur-glass': () => [
    path('M7.5 3.5L16.5 3.5L16.5 9C16.5 12 14.5 14 12 14S7.5 12 7.5 9Z'),
    path('M7.5 8L16.5 8'),
    path('M12 14L12 20.5'),
    path('M8 20.5L16 20.5'),
  ],
  'absinthe-fountain': (p) => [
    round(12, 6.5, 4.5, p),
    path('M7.5 6.5L16.5 6.5'),
    path('M12 11L12 21'),
    path('M9 21L15 21'),
    pline(
      [
        [12, 13],
        [6, 13],
        [6, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [12, 13],
        [18, 13],
        [18, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [3.5, 16.5],
        [8.5, 16.5],
        [7.5, 21],
        [4.5, 21],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    poly(
      [
        [15.5, 16.5],
        [20.5, 16.5],
        [19.5, 21],
        [16.5, 21],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
  ],
  'wine-cooler-bucket': (p) => [
    poly(
      [
        [5, 11],
        [19, 11],
        [17, 21],
        [7, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M3.5 11L20.5 11'),
    poly(
      [
        [8.5, 11],
        [10, 8],
        [14, 4.5],
        [15, 2.5],
        [18, 4.5],
        [16, 6],
        [14, 11],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    round(12, 15.5, 2, p),
  ],
  'boot-glass': () => [
    path(
      'M6 3L14 3L14 12.5C14 14 15.5 14.5 17.5 15.5C20 17 19.5 21 17 21L7 21C5.5 21 5 19.8 5.5 18.5C6 17 6 15.5 6 14Z',
    ),
    path('M6 7C7.5 6 9 6 10 7S12.5 8 14 7'),
  ],
  'yard-glass': () => [
    path(
      'M8 2.5L16 2.5L13.5 7L13.5 13.5C16 14.5 17 16 17 17.5C17 20 14.8 21.5 12 21.5S7 20 7 17.5C7 16 8 14.5 10.5 13.5L10.5 7Z',
    ),
    path('M10.5 9L13.5 9'),
    path('M7 17.5L17 17.5'),
  ],
  mojito: (p) => [
    poly(
      [
        [6, 9.5],
        [18, 9.5],
        [16.5, 21],
        [7.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M11 9.5C7.5 9.5 5.5 7 5.5 3.5C9 3.5 11 6 11 9.5Z'),
    path('M11 9.5C10.5 6.5 12 4.5 14.5 4C15 6.5 14 8.5 11 9.5Z'),
    path('M14 9.5L18.5 3'),
    poly(
      [
        [9.96, 12.13],
        [13.87, 12.96],
        [13.04, 16.87],
        [9.13, 16.04],
      ],
      [1, 1, 1, 1],
      p,
    ),
    dot(14, 18),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'gin-bottle': P(5, ['rattle'], rattle(ALL, [12, 21], 0.9)),
  'rum-bottle': P(4, ['rattle'], rattle(ALL, [12, 21], 0.9)),
  'vodka-bottle': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.9)),
  decanter: P(3, ['swing'], swing(ALL, [4, 21], -8)),
  'liqueur-glass': P(4, ['swing'], swing(ALL, [12, 20.5], 6)),
  'absinthe-fountain': P(8, ['rattle'], rattle(ALL, [12, 21], 0.9)),
  'wine-cooler-bucket': P(4, ['rattle'], rattle(ALL, [12, 21], 0.9)),
  'boot-glass': P(2, ['rattle'], rattle(ALL, [12.23, 21], 0.9)),
  'yard-glass': P(3, ['swing'], swing(ALL, [12, 21.5], 6)),
  mojito: P(6, ['rattle'], rattle(ALL, [12, 21], 0.9)),
}
