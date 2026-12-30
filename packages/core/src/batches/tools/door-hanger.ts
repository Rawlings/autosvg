// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'door-hanger': 'tools',
  'star-plaque': 'tools',
  'vacancy-sign': 'tools',
  'chafing-dish': 'tools',
  'food-warmer': 'tools',
  'serving-cart': 'tools',
  'tiered-stand': 'tools',
  'canape-tray': 'tools',
  'drink-dispenser': 'tools',
  'coffee-percolator': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'door-hanger': (p) => [
    rect(6, 2.5, 12, 19, R(3, p, 6)),
    round(12, 8.5, 3, p),
    path('M12 2.5L12 5.5'),
    path('M9 15L15 15'),
    path('M9 18L13 18'),
  ],
  'star-plaque': (p) => [
    rect(3, 3.5, 18, 17, R(2, p, 8.5)),
    poly(
      [
        [12, 6.5],
        [13.4, 9.4],
        [16.5, 9.8],
        [14.2, 12],
        [14.8, 15],
        [12, 13.5],
        [9.2, 15],
        [9.8, 12],
        [7.5, 9.8],
        [10.6, 9.4],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
    path('M9 17.5L15 17.5'),
  ],
  'vacancy-sign': (p) => [
    rect(3, 9.5, 18, 11, R(2, p, 5.5)),
    pline(
      [
        [7.5, 9.5],
        [12, 3.5],
        [16.5, 9.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [9, 12.5],
        [12, 17.5],
        [15, 12.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'chafing-dish': () => [
    path('M4 11c0-8 16-8 16 0'),
    path('M12 5L12 3'),
    path('M2.5 11L21.5 11'),
    path('M4.5 11L4.5 12.5C4.5 13.7 5.5 14.5 6.5 14.5L17.5 14.5C18.5 14.5 19.5 13.7 19.5 12.5L19.5 11'),
    path('M6 14.5L5 21'),
    path('M18 14.5L19 21'),
    path('M12 16.5C10 18.8 10.5 21 12 21S14 18.8 12 16.5Z'),
  ],
  'food-warmer': () => [
    path('M6 9C6 2.5 18 2.5 18 9Z'),
    path('M12 4.13L12 2.5'),
    path('M8 11.5L7 14'),
    path('M12 11.5L12 14'),
    path('M16 11.5L17 14'),
    path('M3 17.5L21 17.5C20 20 18 21 16 21L8 21C6 21 4 20 3 17.5Z'),
  ],
  'serving-cart': (p) => [
    pline(
      [
        [2.5, 5],
        [5, 5],
        [5, 17],
        [19, 17],
        [19, 9.5],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    path('M5 9.5L20.5 9.5'),
    path('M8 9.5C8 3.5 16 3.5 16 9.5'),
    path('M12 5L12 3.5'),
    round(7.5, 19.5, 2, p),
    round(16.5, 19.5, 2, p),
  ],
  'tiered-stand': (p) => [
    round(12, 5, 1.5, p),
    path('M12 6.5L12 10'),
    path('M7.5 10L16.5 10C15.7 11.5 14.5 12 12 12S8.3 11.5 7.5 10Z'),
    path('M12 12L12 18'),
    path('M4 18L20 18C18.8 20.5 16 21 12 21S5.2 20.5 4 18Z'),
  ],
  'canape-tray': (p) => [
    rect(2.5, 16, 19, 3.5, R(1.5, p, 1.75)),
    round(6, 13, 3, p),
    rect(9.5, 10.5, 5, 5.5, R(1, p, 2.5)),
    poly(
      [
        [15.5, 16],
        [18.5, 10],
        [21.5, 16],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M6 10L6 5'),
    path('M12 10.5L12 5.5'),
  ],
  'drink-dispenser': (p) => [
    rect(4.5, 6, 12, 12, R(3, p, 6)),
    path('M7 6L7 4C7 3.4 7.4 3 8 3L13 3C13.6 3 14 3.4 14 4L14 6'),
    path('M4.5 10.5C6.5 9 8.5 9 10.5 10.5S14.5 12 16.5 10.5'),
    pline(
      [
        [16.5, 15],
        [20, 15],
        [20, 17.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M6.55 17.85L5.5 21.5'),
    path('M14.45 17.85L15.5 21.5'),
  ],
  'coffee-percolator': (p) => [
    path('M7.5 9L16.5 9L18 20C18.1 20.6 17.6 21 17 21L7 21C6.4 21 5.9 20.6 6 20Z'),
    path('M8 9C8 5.5 16 5.5 16 9'),
    round(12, 4.5, 1.5, p),
    path('M16.84 11.52C22 11.5 22 18.5 17.7 18.5'),
    path('M7.3 10.5L3 9C5 10.5 5 13 6.68 14.98'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'door-hanger': P(5, ['swing'], swing(ALL, [12, 8.5], 8)),
  'star-plaque': P(3, ['shine'], pop(1, [12, 11], 0.12)),
  'vacancy-sign': P(3, ['swing'], swing(ALL, [12, 3.5], 6)),
  'chafing-dish': P(7, ['flame'], flicker(6, [12, 21])),
  'food-warmer': P(6, ['glow'], ...stagger([2, 3, 4], { x: 0, y: 0.8 })),
  'serving-cart': P(6, ['roll'], rattle(ALL, [11.5, 21.5], 0.8)),
  'tiered-stand': P(5, ['turn'], rattle(ALL, [12, 12.25], 0.8)),
  'canape-tray': P(6, ['serve'], lift(ALL, [12, 19.5], 1)),
  'drink-dispenser': P(6, ['pour'], rattle(3, [16.5, 15], 1)),
  'coffee-percolator': P(5, ['boil'], rattle(ALL, [11.91, 21], 0.8)),
}
