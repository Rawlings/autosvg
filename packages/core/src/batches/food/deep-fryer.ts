// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'deep-fryer': 'food',
  'slow-cooker': 'food',
  'pressure-cooker': 'food',
  cloche: 'food',
  'serving-tray': 'food',
  'menu-card': 'food',
  'salt-shaker': 'food',
  'pepper-mill': 'food',
  'sauce-bottle': 'food',
  'oil-bottle': 'food',
}

export const recipes: Record<string, Recipe> = {
  'deep-fryer': (p) => [
    rect(2.5, 11, 14, 9.5, R(2.5, p, 4.75)),
    pline(
      [
        [16.5, 13.5],
        [19, 7.5],
        [21.5, 7.5],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [2.36, 5.05],
        [4.78, 4.4],
        [6.46, 10.68],
        [4.04, 11.32],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(8.5, 3, 2.5, 8, R(0.5, p, 1.25)),
    poly(
      [
        [14.22, 4.4],
        [16.64, 5.05],
        [14.96, 11.32],
        [12.54, 10.68],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7 11L7 20.5M12 11L12 20.5M2.5 15.75L16.5 15.75'),
  ],
  'slow-cooker': (p) => [
    path('M4 10.5L20 10.5L20 14C20 17.3 17.5 19.5 14.5 19.5L9.5 19.5C6.5 19.5 4 17.3 4 14Z'),
    path('M4.5 10.5C5.3 7.3 8.5 6 12 6S18.7 7.3 19.5 10.5'),
    rect(10, 3.5, 4, 2.5, R(1, p, 1.25)),
    path('M4 11.5L2.5 11.5L2.5 13.5L4 13.5'),
    path('M20 11.5L21.5 11.5L21.5 13.5L20 13.5'),
    path('M9 15.5L15 15.5'),
  ],
  'pressure-cooker': (p) => [
    path('M3.5 11.5L17.5 11.5L17.5 17C17.5 19 16 20.5 14 20.5L7 20.5C5 20.5 3.5 19 3.5 17Z'),
    rect(2.5, 8.5, 16, 3, R(1.5, p, 1.5)),
    rect(9, 5, 3, 3.5, R(1, p, 1.5)),
    path('M18.5 10L21.5 10'),
    path('M15 6C13.8 4.8 16.2 4.2 15 3'),
  ],
  cloche: (p) => [path('M4 17C4 12 7.5 8 12 8S20 12 20 17Z'), round(12, 5.5, 1.5, p), path('M2.5 20L21.5 20')],
  'serving-tray': () => [
    path('M5.5 9.5C5.5 5.9 8.4 3 12 3S18.5 5.9 18.5 9.5'),
    path('M3 9.5L21 9.5'),
    dot(12, 3),
    path('M3 13.5L13 13.5C14.1 13.5 15 14.3 15 15.4S14.1 17.3 13 17.3L10 17.3'),
    path('M15 16L18.3 13.6C20 12.4 21.7 14.4 20.3 15.7L16.3 19.5C15.5 20.2 14.5 20.5 13.5 20.5L3 20.5'),
  ],
  'menu-card': (p) => [
    rect(5, 3, 14, 18, R(2, p, 7)),
    path('M7.5 6.5L7.5 9C7.5 11.7 11.5 11.7 11.5 9L11.5 6.5'),
    path('M9.5 6.5L9.5 15'),
    path('M16 15L16 6.5C13.5 7.5 13.5 11 16 12'),
    path('M9 18L15 18'),
  ],
  'salt-shaker': (p) => [
    path('M12.65 16.3C10.53 18.42 8.4 18.42 6.99 17.01S5.58 13.47 7.7 11.35Z'),
    poly(
      [
        [12.65, 16.3],
        [7.7, 11.35],
        [14.41, 2.51],
        [21.49, 9.59],
      ],
      [2, 2, 2, 2],
      p,
    ),
    dot(5, 16),
    dot(7.5, 19.5),
    dot(4, 20),
  ],
  'pepper-mill': (p) => [
    path('M9 8c-1 3 1 4 1 6s-3 3-2 7h8c1-4-2-5-2-7s2-3 1-6z'),
    path('M9 8c0-3 6-3 6 0z'),
    round(12, 4, 1, p),
  ],
  'sauce-bottle': (p) => [
    path('M9 8L15 8C16.5 9 17 10.5 17 12L17 19C17 20.1 16.1 21 15 21L9 21C7.9 21 7 20.1 7 19L7 12C7 10.5 7.5 9 9 8Z'),
    poly(
      [
        [10, 8],
        [11, 3],
        [13, 3],
        [14, 8],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(9.5, 12.5, 5, 4, R(1, p, 2)),
  ],
  'oil-bottle': () => [
    path(
      'M10 3L14 3L14 8C16 9 17 10.5 17 12L17 19C17 20.1 16.1 21 15 21L9 21C7.9 21 7 20.1 7 19L7 12C7 10.5 8 9 10 8Z',
    ),
    path('M10 6L14 6'),
    path('M12 12C14 14.2 14 15 14 15.7A2 2 0 0 1 10 15.7C10 15 10 14.2 12 12Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'deep-fryer': P(6, ['lift'], lift(ALL, [11.99, 20.5], 1.5)),
  'slow-cooker': P(6, ['rattle'], rattle([1, 2], [12, 7], 1)),
  'pressure-cooker': P(5, ['rattle'], rattle([2, 4], [12.17, 5.75], 1)),
  cloche: P(3, ['lift'], lift([0, 1], [12, 10.5], 2)),
  'serving-tray': P(5, ['lift'], lift(ALL, [12, 20.5], 1)),
  'menu-card': P(5, ['lift'], lift(ALL, [12, 21], 1)),
  'salt-shaker': P(5, ['rattle'], rattle([0, 1], [13.23, 10.77], 1)),
  'pepper-mill': P(3, ['swing'], swing([1, 2], [12, 8], 10)),
  'sauce-bottle': P(3, ['press'], press(ALL, [12, 21], 1)),
  'oil-bottle': P(3, ['swing'], swing(ALL, [12, 21], 8)),
}
