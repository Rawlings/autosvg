// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'latte-stencil': 'tools',
  'cupping-spoon': 'tools',
  'coffee-sack': 'tools',
  'roast-drum': 'tools',
  'hand-grinder': 'tools',
  'cezve-stand': 'tools',
  'sandwich-board': 'tools',
  'loyalty-stamp': 'tools',
  'tip-jar': 'tools',
  'pastry-case': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'latte-stencil': (p) => [
    round(11, 13, 8, p),
    path('M11 8.5L12.3 11.4L15.3 11.8L13.1 13.9L13.7 16.9L11 15.4L8.3 16.9L8.9 13.9L6.7 11.8L9.7 11.4Z'),
    path('M15.5 6.4L18.5 3.4C19.5 2.4 22 4.5 21 5.5L17.76 8.72'),
  ],
  'cupping-spoon': () => [
    path('M3 15.5C3 12.5 5.5 10.5 8 11C10.5 11.5 11.5 14 10.5 16.5C9.3 19.2 6.5 20 4.8 19C3.5 18.2 3 17 3 15.5Z'),
    path('M10.2 12.36L19 4.5C20 3.8 21 5 20.3 6L10.87 14.99'),
  ],
  'coffee-sack': () => [
    path('M8 6.5C5 9.5 4 13 4 17C4 20 6 21.5 9 21.5L15 21.5C18 21.5 20 20 20 17C20 13 19 9.5 16 6.5Z'),
    path('M8 6.5L6.5 2.5C9 3.8 11 3.5 12 2.8C13 3.5 15 3.8 17.5 2.5L16 6.5'),
    path('M12 11C14.5 11 15 13 14.2 15C13.3 17 11 18.5 10 17.5C9 16.3 9 14 10 12.5C10.5 11.5 11.2 11 12 11Z'),
    path('M13.05 11.15C13 13.5 10.5 14.5 10.4 17.7'),
  ],
  'roast-drum': (p) => [
    rect(3, 4, 15, 12, R(3, p, 6)),
    path('M7.5 4L7.5 16'),
    path('M13.5 4L13.5 16'),
    path('M18 10L21 10'),
    path('M21 10L21 13'),
    path('M5.5 16L4 20.5'),
    path('M15.5 16L17 20.5'),
  ],
  'hand-grinder': (p) => [
    rect(4, 12, 14, 9.5, R(2, p, 4.75)),
    path('M6.5 12C6.5 7.5 15.5 7.5 15.5 12'),
    pline(
      [
        [11, 8.6],
        [11, 4.5],
        [16, 4.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    round(18, 4.5, 2, p),
    rect(8, 15.5, 6, 3, R(1, p, 1.5)),
  ],
  'cezve-stand': () => [
    path('M4.5 5.5L14.5 5.5L13 8.5C15.5 11.5 14.5 15 12.5 15L6.5 15C4.5 15 3.5 11.5 6 8.5Z'),
    path('M13.35 8.96L21 3.5'),
    path('M3 17.5L16.5 17.5'),
    path('M4.5 17.5L3 21'),
    path('M15 17.5L16.5 21'),
  ],
  'sandwich-board': (p) => [
    poly(
      [
        [7, 3.5],
        [17, 3.5],
        [19, 18],
        [5, 18],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5.5 17.76L4 21.5'),
    path('M18.5 17.76L20 21.5'),
    path('M9 8L15 8'),
    path('M9 11.5L15 11.5'),
    path('M10 15L14 15'),
  ],
  'loyalty-stamp': (p) => [
    rect(2.5, 4.5, 19, 15, R(2.5, p, 7.5)),
    round(7, 9.5, 2, p),
    round(12, 9.5, 2, p),
    round(17, 9.5, 2, p),
    round(7, 14.5, 2, p),
    round(12, 14.5, 2, p),
    path('M17 12.2L17.7 13.7L19.3 13.9L18.1 15L18.4 16.7L17 15.9L15.6 16.7L15.9 15L14.7 13.9L16.3 13.7Z'),
  ],
  'tip-jar': (p) => [
    path(
      'M6.5 8.5C5.5 9.5 5 10.5 5 12L5 19C5 20.5 6 21.5 7.5 21.5L16.5 21.5C18 21.5 19 20.5 19 19L19 12C19 10.5 18.5 9.5 17.5 8.5Z',
    ),
    rect(6, 6, 12, 2.5, R(1, p, 1.25)),
    round(12, 3.5, 1, p),
    round(10, 17.5, 2, p),
    round(14.5, 14, 2, p),
  ],
  'pastry-case': (p) => [
    rect(3, 3.5, 18, 15, R(2.5, p, 7.5)),
    path('M3 11L21 11'),
    path('M6.5 11C6.5 6.5 11.5 6.5 11.5 11'),
    path('M13 11C13 6.5 18 6.5 18 11'),
    poly(
      [
        [7, 18.5],
        [17, 18.5],
        [17, 15.5],
        [7, 14],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6 18.5L6 21.5'),
    path('M18 18.5L18 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'latte-stencil': P(3, ['rattle'], rattle(ALL, [12.12, 12.07], 0.8)),
  'cupping-spoon': P(2, ['swing'], swing(ALL, [11.77, 11.85], 10)),
  'coffee-sack': P(4, ['lift'], lift(1, [12, 6.5], 1)),
  'roast-drum': P(7, ['swing'], swing([3, 4], [18, 10], 30)),
  'hand-grinder': P(5, ['swing'], swing([2, 3], [11, 8.6], 12)),
  'cezve-stand': P(5, ['lift'], lift([0, 1], [12.75, 9.25], 1)),
  'sandwich-board': P(6, ['rattle'], rattle(ALL, [12, 3.5], 0.8)),
  'loyalty-stamp': P(7, ['pop'], pop(6, [17, 14.5], 0.25)),
  'tip-jar': P(5, ['lift'], lift(2, [12, 3.5], 1)),
  'pastry-case': P(7, ['lift'], lift([2, 3], [12.25, 11], 1)),
}
