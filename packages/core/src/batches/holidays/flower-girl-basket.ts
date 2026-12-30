// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'flower-girl-basket': 'holidays',
  'wedding-invitation': 'holidays',
  'unity-candle': 'holidays',
  'toasting-glasses': 'holidays',
  'cake-knife': 'holidays',
  'sweetheart-table': 'holidays',
  'bride-and-groom': 'holidays',
  'mehndi-hand': 'holidays',
  'wedding-arch-drape': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'flower-girl-basket': (p) => [
    path('M5.5 11C5.5 5.5 8.5 4 12 4S18.5 5.5 18.5 11'),
    poly(
      [
        [3.5, 11],
        [20.5, 11],
        [17.5, 21],
        [6.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path(
      'M12 14C12.8 12.2 15.2 13.2 14.2 15C16.2 14.8 16.2 17.4 14.2 17.2C15.2 19 12.8 20 12 18.2C11.2 20 8.8 19 9.8 17.2C7.8 17.4 7.8 14.8 9.8 15C8.8 13.2 11.2 12.2 12 14Z',
    ),
    path('M12 4C10.5 2.5 8 3.5 9 5S11.5 5.5 12 4C12.5 5.5 14 6.5 15 5S13.5 2.5 12 4Z'),
  ],
  'wedding-invitation': (p) => [
    poly(
      [
        [3, 10.5],
        [12, 16.5],
        [21, 10.5],
        [21, 21],
        [3, 21],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M6 12.5L6 3L18 3L18 12.5'),
    path(
      'M12 11.5C9.5 10 9 9 9 7.8C9 6.9 9.7 6.2 10.5 6.2C11.2 6.2 11.7 6.6 12 7.2C12.3 6.6 12.8 6.2 13.5 6.2C14.3 6.2 15 6.9 15 7.8C15 9 14.5 10 12 11.5Z',
    ),
  ],
  'unity-candle': (p) => [
    rect(9, 10.5, 6, 11, R(1, p, 3)),
    path('M12 3C13.2 4.4 13.8 5.2 13.8 6.1A1.8 1.8 0 0 1 10.2 6.1C10.2 5.2 10.8 4.4 12 3Z'),
    path('M4.5 13.5L4.5 21.5'),
    path('M19.5 13.5L19.5 21.5'),
    path(
      'M4.5 7.5C5.3 8.5 5.7 9.1 5.7 9.7A1.2 1.2 0 0 1 3.3 9.7C3.3 9.1 3.7 8.5 4.5 7.5ZM19.5 7.5C20.3 8.5 20.7 9.1 20.7 9.7A1.2 1.2 0 0 1 18.3 9.7C18.3 9.1 18.7 8.5 19.5 7.5Z',
    ),
    path('M2.5 21.5L21.5 21.5'),
  ],
  'toasting-glasses': () => [
    path('M7.1 3.5C6.2 7 5 11 6.7 12.8C8.7 13.5 11.5 9.5 11.8 5.1Z'),
    path('M16.9 3.5C17.8 7 19 11 17.3 12.8C15.3 13.5 12.5 9.5 12.2 5.1Z'),
    path('M6.7 12.8L4.46 19.64'),
    path('M17.3 12.8L19.54 19.64'),
    path('M2.5 19L6.5 20.3'),
    path('M21.5 19L17.5 20.3'),
  ],
  'cake-knife': (p) => [
    path('M3 21L12.5 8L16 11.5C13.5 16.5 9 20 3 21Z'),
    poly(
      [
        [13.75, 8.21],
        [19.41, 2.55],
        [21.53, 4.67],
        [15.87, 10.33],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M17.5 7.5C20 8.5 18.5 11.5 21.5 13M17.5 7.5C18 10.5 15.5 11.5 16.5 14.5'),
  ],
  'sweetheart-table': () => [
    path(
      'M12 9C9.5 7.5 8.5 6.3 8.5 5C8.5 4 9.3 3.2 10.3 3.2C11 3.2 11.6 3.6 12 4.2C12.4 3.6 13 3.2 13.7 3.2C14.7 3.2 15.5 4 15.5 5C15.5 6.3 14.5 7.5 12 9Z',
    ),
    path('M3 13L21 13'),
    path(
      'M4 13L4 20C5.3 21.5 6.7 21.5 8 20C9.3 21.5 10.7 21.5 12 20C13.3 21.5 14.7 21.5 16 20C17.3 21.5 18.7 21.5 20 20L20 13',
    ),
    path('M3 13L3 8C3 5.5 6.5 5.5 6.5 8L6.5 13M17.5 13L17.5 8C17.5 5.5 21 5.5 21 8L21 13'),
  ],
  'bride-and-groom': (p) => [
    round(6, 5.5, 2.5, p),
    path('M2.5 21.5L2.5 14.5C2.5 12 4 10.7 6 10.7S9.5 12 9.5 14.5L9.5 21.5'),
    path('M4.5 13L7.5 15L7.5 13L4.5 15Z'),
    round(17, 7.5, 2, p),
    path('M12.5 13C12.5 5.5 14 2.5 17 2.5S21.5 5.5 21.5 13'),
    path('M17 12.5C15 14.5 13.5 17 12.5 21.5L21.5 21.5C20.5 17 19 14.5 17 12.5Z'),
  ],
  'mehndi-hand': (p) => [
    path(
      'M7.5 14.5L7.5 5.5C7.5 4.5 8.1 4 9 4S10.5 4.5 10.5 5.5L10.5 11L10.5 4C10.5 3 11.1 2.5 12 2.5S13.5 3 13.5 4L13.5 11L13.5 5C13.5 4 14.1 3.5 15 3.5S16.5 4 16.5 5L16.5 11L16.5 7.5C16.5 6.5 17.1 6 18 6S19.5 6.5 19.5 7.5L19.5 15C19.5 19 17 21.5 13 21.5C10 21.5 8.5 20 7 17.5L4.3 14C3.7 13 4.1 12.2 4.9 11.9S6.5 12 7.5 14.5Z',
    ),
    round(13.5, 15.5, 3, p),
    dot(13.5, 15.5),
  ],
  'wedding-arch-drape': (p) => [
    pline(
      [
        [3.5, 21.5],
        [3.5, 5],
        [9.5, 5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [14.5, 5],
        [20.5, 5],
        [20.5, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    round(12, 5, 2.5, p),
    path('M12 7.5C10.5 11.5 7.5 13 3.5 14C6.5 15.5 7.5 18 8 21.5'),
    path('M12 7.5C13.5 11.5 16.5 13 20.5 14C17.5 15.5 16.5 18 16 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'flower-girl-basket': P(4, ['swing'], swing(ALL, [12, 3.5], 9)),
  'wedding-invitation': P(3, ['lift'], lift([1, 2], [12, 12.5], 1.2)),
  'unity-candle': P(6, ['flicker'], flicker(1, [12, 7.9])),
  'toasting-glasses': P(6, ['rattle'], swing([0, 2, 4], [4.5, 19.5], 6), swing([1, 3, 5], [19.5, 19.5], -6)),
  'cake-knife': P(3, ['press'], press(ALL, [12.25, 12.09], 0.8)),
  'sweetheart-table': P(4, ['pop'], pop(0, [12, 6], 0.15)),
  'bride-and-groom': P(6, ['lift'], lift(ALL, [12, 21.5], 1)),
  'mehndi-hand': P(3, ['swing'], swing(ALL, [13.5, 21.5], 7)),
  'wedding-arch-drape': P(5, ['pop'], pop(2, [12, 5], 0.15)),
}
