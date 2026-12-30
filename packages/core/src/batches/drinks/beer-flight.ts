// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'beer-flight': 'drinks',
  'beer-can': 'drinks',
  growler: 'drinks',
  'highball-glass': 'drinks',
  'rocks-glass': 'drinks',
  'coupe-glass': 'drinks',
  'hurricane-glass': 'drinks',
  'tiki-mug': 'drinks',
  'copper-mug': 'drinks',
  'whiskey-bottle': 'drinks',
}

export const recipes: Record<string, Recipe> = {
  'beer-flight': (p) => [
    rect(2.5, 15.5, 19, 3.5, R(1.5, p, 1.75)),
    poly(
      [
        [3.5, 7.5],
        [8, 7.5],
        [7.3, 15.5],
        [4.2, 15.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [9.75, 5.5],
        [14.25, 5.5],
        [13.55, 15.5],
        [10.45, 15.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [16, 7.5],
        [20.5, 7.5],
        [19.8, 15.5],
        [16.7, 15.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3.8 10.5L7.7 10.5'),
    path('M10 9L14 9'),
    path('M16.3 10.5L20.2 10.5'),
  ],
  'beer-can': (p) => [
    poly(
      [
        [6, 5],
        [7.5, 3],
        [16.5, 3],
        [18, 5],
        [18, 19],
        [16.5, 21],
        [7.5, 21],
        [6, 19],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M6 6.5L18 6.5'),
    path('M6 17.5L18 17.5'),
    round(12, 12, 3, p),
  ],
  growler: (p) => [
    path(
      'M9.5 6L13.5 6L13.5 8C16.5 9 18 11 18 13.5L18 19C18 20 17 21 16 21L7 21C6 21 5 20 5 19L5 13.5C5 11 6.5 9 9.5 8Z',
    ),
    rect(8.5, 2.5, 6, 3.5, R(1, p, 1.75)),
    path('M14.05 5.83C18.5 5 20.5 8 17.31 10.82'),
    rect(8, 13, 7.5, 5, R(1.5, p, 2.5)),
  ],
  'highball-glass': (p) => [
    poly(
      [
        [6.5, 3],
        [17.5, 3],
        [16.5, 21],
        [7.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6.9 9L17.1 9'),
    poly(
      [
        [9.96, 11.13],
        [13.87, 11.96],
        [13.04, 15.87],
        [9.13, 15.04],
      ],
      [1, 1, 1, 1],
      p,
    ),
    dot(14, 17.5),
    dot(10.5, 18.5),
  ],
  'rocks-glass': (p) => [
    poly(
      [
        [3.5, 4.5],
        [20.5, 4.5],
        [19, 19.5],
        [5, 19.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M4.8 16.5L19.2 16.5'),
    poly(
      [
        [9.75, 7.4],
        [16.1, 8.75],
        [14.75, 15.1],
        [8.4, 13.75],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'coupe-glass': () => [
    path('M3.5 4L20.5 4C20.5 9 16.5 12 12 12S3.5 9 3.5 4Z'),
    path('M12 12L12 20'),
    path('M7 20L17 20'),
    path('M4.11 7L19.89 7'),
  ],
  'hurricane-glass': () => [
    path(
      'M7 3L17 3C17 6 15 7 15 9.5C15 11.5 17 12.5 16.5 15C16 17.5 14 18.5 12 18.5S8 17.5 7.5 15C7 12.5 9 11.5 9 9.5C9 7 7 6 7 3Z',
    ),
    path('M12 18.5L12 21'),
    path('M8 21L16 21'),
    path('M8.3 7L15.7 7'),
  ],
  'tiki-mug': (p) => [
    poly(
      [
        [5, 5],
        [19, 5],
        [17.5, 9],
        [17.5, 17],
        [19, 21],
        [5, 21],
        [6.5, 17],
        [6.5, 9],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M8.5 9.5C9.5 8 11 8.5 12 10C13 8.5 14.5 8 15.5 9.5'),
    path('M12 10L12 13'),
    dot(9.5, 12),
    dot(14.5, 12),
    rect(9, 15, 6, 3.5, R(1, p, 1.75)),
    path('M12 15L12 18.5'),
    path('M14 5L16.5 2.5'),
  ],
  'copper-mug': (p) => [
    poly(
      [
        [4, 8],
        [15, 8],
        [15, 21],
        [4, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M15 10.5L17.5 10.5C21.5 10.5 21.5 18 17.5 18L15 18'),
    path('M6 8C6 4.5 11 2.5 13.5 4.5L10 8'),
    dot(7.5, 13),
    dot(11.5, 15),
    dot(7.5, 17),
  ],
  'whiskey-bottle': (p) => [
    path('M10 5.5L14 5.5L14 8L17.5 10.5L17.5 19.5C17.5 20.5 17 21 16 21L8 21C7 21 6.5 20.5 6.5 19.5L6.5 10.5L10 8Z'),
    rect(9.5, 2.5, 5, 3, R(1, p, 1.5)),
    rect(9, 12.5, 6, 5, R(1, p, 2.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'beer-flight': P(7, ['lift'], lift(ALL, [12, 19], 1)),
  'beer-can': P(4, ['rattle'], rattle(ALL, [12, 21], 0.9)),
  growler: P(4, ['swing'], swing(ALL, [11.94, 21], 6)),
  'highball-glass': P(5, ['lift'], lift([3, 4], [12.25, 18], 1)),
  'rocks-glass': P(3, ['rattle'], rattle(2, [12.25, 11.25], 0.9)),
  'coupe-glass': P(4, ['swing'], swing(ALL, [12, 20], 6)),
  'hurricane-glass': P(4, ['swing'], swing(ALL, [12, 21], 6)),
  'tiki-mug': P(8, ['rattle'], rattle(ALL, [12, 21], 0.9)),
  'copper-mug': P(6, ['swing'], swing(ALL, [12.25, 21], 6)),
  'whiskey-bottle': P(3, ['rattle'], rattle(ALL, [12, 21], 0.9)),
}
