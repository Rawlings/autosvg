// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cheese-slice': 'food',
  'cream-carton': 'food',
  'yogurt-drink': 'food',
  'ice-cream-tub': 'food',
  'frozen-pizza-box': 'food',
  'fish-stick': 'food',
  'freezer-bag': 'food',
  'deli-tub': 'food',
  'whipped-cream-can': 'food',
}

export const recipes: Record<string, Recipe> = {
  'cheese-slice': (p) => [
    path('M6 4L18 4C19.2 4 20 4.8 20 6L20 14L14 20L6 20C4.8 20 4 19.2 4 18L4 6C4 4.8 4.8 4 6 4Z'),
    path('M20 14C16 13.5 14.5 15 14 20'),
    round(9, 9, 2, p),
    round(14.5, 8, 1, p),
    round(9.5, 15, 1, p),
  ],
  'cream-carton': (p) => [
    poly(
      [
        [6, 9.5],
        [9, 5],
        [15, 5],
        [18, 9.5],
        [18, 21],
        [6, 21],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M9 5.12L9 3L15 3L15 5.12'),
    path('M6 9.5L18 9.5'),
    path(
      'M9.5 17.5C9.5 16 10.5 15.5 11.5 15.5C11 14.5 11.5 13.3 13 13C12.7 14 13.5 14.5 14 15C14.8 15.7 15 16.7 14.5 17.5Z',
    ),
  ],
  'yogurt-drink': (p) => [
    rect(8, 6, 8, 2.5, R(1, p, 1.25)),
    path(
      'M9 8.5C9 10.3 7 11 7 13C7 14.2 7.8 14.7 7.8 15.5S7 17 7 18.5C7 20 8 21 9.5 21L14.5 21C16 21 17 20 17 18.5C17 17 16.2 16.3 16.2 15.5S17 14.2 17 13C17 11 15 10.3 15 8.5',
    ),
    pline(
      [
        [12, 6],
        [13, 3],
        [16.5, 2.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'ice-cream-tub': (p) => [
    poly(
      [
        [5, 12],
        [19, 12],
        [17.5, 21],
        [6.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(4, 9.5, 16, 2.5, R(1, p, 1.25)),
    path('M6.5 9.5C6 6.5 7.5 5 9.5 5C10 3.5 11 3 12 3S14 3.5 14.5 5C16.5 5 18 6.5 17.5 9.5'),
    path('M9.5 5C9.2 6.5 10 7.8 11.5 8'),
    path('M9 16.5L15 16.5'),
  ],
  'frozen-pizza-box': (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path('M5.5 11C9 9 15 9 18.5 11L12 19Z'),
    dot(10.5, 12.5),
    dot(13, 13.5),
    path('M12 5L12 8'),
    path('M10.7 5.75L13.3 7.25'),
    path('M13.3 5.75L10.7 7.25'),
  ],
  'fish-stick': (p) => [
    poly(
      [
        [2.5, 8],
        [13, 2.5],
        [17, 5],
        [17, 8],
        [6.5, 13.5],
        [2.5, 11],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M2.65 8.09L6.5 10.5L16.87 5.07M6.5 10.5L6.5 13.35'),
    path('M7.5 8L9 7.2'),
    path('M11.5 5.8L13.16 7.01'),
    poly(
      [
        [7, 16],
        [15.5, 11.5],
        [16.5, 13.5],
        [18.5, 12.5],
        [19, 14.5],
        [21.5, 15],
        [21.5, 16.5],
        [11, 21.5],
        [7, 19],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7 16L11 18.5L21.39 15.09M11 18.5L11 21.5'),
    path('M11.5 16L13 15.2'),
    path('M15 16L16.07 16.81'),
  ],
  'freezer-bag': () => [
    path('M5 4L19 4L19 19C19 20.2 18.2 21 17 21L7 21C5.8 21 5 20.2 5 19Z'),
    path('M5 7.5L19 7.5'),
    path('M12 10.5L12 18'),
    path('M8.8 12.4L15.2 16.1'),
    path('M15.2 12.4L8.8 16.1'),
  ],
  'deli-tub': (p) => [
    rect(2.5, 4.5, 19, 3, R(1.5, p, 1.5)),
    poly(
      [
        [3.5, 7.5],
        [20.5, 7.5],
        [18.5, 19.5],
        [5.5, 19.5],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    round(9, 13.5, 2, p),
    path('M13 16C13 13 14.2 11.5 16.5 11.5C16.5 14.5 15.3 16 13 16Z'),
  ],
  'whipped-cream-can': (p) => [
    rect(4.5, 9.5, 9, 11.5, R(2, p, 4.5)),
    path('M6 9.5C6 7.5 7 6.5 9 6.5S12 7.5 12 9.5'),
    pline(
      [
        [9, 6.5],
        [9, 4.5],
        [13.5, 3],
      ],
      [0, 1, 0],
      p,
    ),
    path(
      'M13.5 8.5C13.5 7 14.5 6.5 15.7 6.5C15.2 5 16 3.7 17.7 3.5C17.4 4.8 18.4 5.3 19.1 6.1C20.1 7.2 20 8.5 18.7 8.5Z',
    ),
    path('M4.5 13.5L13.5 13.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cheese-slice': P(5, ['flip'], swing(ALL, [12, 12], 7)),
  'cream-carton': P(4, ['tip'], swing(ALL, [18, 21], 7)),
  'yogurt-drink': P(3, ['shake'], rattle(ALL, [12, 21], 1)),
  'ice-cream-tub': P(5, ['scoop'], pop([2, 3], [12, 9.5], 0.1)),
  'frozen-pizza-box': P(7, ['rattle'], rattle(ALL, [12, 21], 1)),
  'fish-stick': P(8, ['nudge'], lift([4, 5, 6, 7], [14.25, 16.59], 1)),
  'freezer-bag': P(5, ['chill'], swing([2, 3, 4], [12, 14.25], 30)),
  'deli-tub': P(4, ['rattle'], rattle(ALL, [12, 19.5], 1)),
  'whipped-cream-can': P(5, ['press'], press([1, 2], [9.75, 9.5], 1), pop(3, [13.5, 8.5], 0.12)),
}
