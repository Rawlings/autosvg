// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pastry-brush': 'tools',
  'dough-scraper': 'tools',
  'cookie-cutter': 'tools',
  'cake-stand': 'tools',
  'cake-server': 'tools',
  'muffin-tin': 'tools',
  'loaf-pan': 'tools',
  'bundt-pan': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'pastry-brush': (p) => [
    poly(
      [
        [13.33, 3.6],
        [20.4, 10.67],
        [16.16, 14.91],
        [9.09, 7.84],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M15.09 5.36L12.27 8.2'),
    path('M16.87 7.14L14.04 9.96'),
    path('M18.64 8.91L15.8 11.73'),
    poly(
      [
        [9.79, 8.55],
        [15.45, 14.21],
        [13.68, 15.97],
        [8.03, 10.32],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9.44 11.73L3.78 18.1C2.37 19.51 4.49 21.63 5.9 20.22L12.27 14.56'),
  ],
  'dough-scraper': (p) => [
    rect(5, 3.5, 14, 5, R(2.5, p, 2.5)),
    poly(
      [
        [2.5, 8.5],
        [21.5, 8.5],
        [21.5, 19.5],
        [20, 20.5],
        [4, 20.5],
        [2.5, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6.5 17L6.5 20.5'),
    path('M10 18L10 20.5'),
    path('M13.5 17L13.5 20.5'),
    path('M17 18L17 20.5'),
  ],
  'cookie-cutter': () => [
    path('M12 7.5C13.5 3 21 3 21 8C21 11.5 16.5 14 12 17C7.5 14 3 11.5 3 8C3 3 10.5 3 12 7.5Z'),
    path('M3 8L3 11C3 14.5 7.5 17 12 20C16.5 17 21 14.5 21 11L21 8'),
    path('M12 17L12 20'),
  ],
  'cake-stand': (p) => [
    path('M2.5 12.5L21.5 12.5C20.5 14.5 18.5 15 16.5 15L7.5 15C5.5 15 3.5 14.5 2.5 12.5Z'),
    path('M10.5 15L10 18.5L7.5 21L16.5 21L14 18.5L13.5 15'),
    rect(6, 6, 12, 6.5, R(2, p, 3.25)),
    path('M12 6L12 3'),
  ],
  'cake-server': (p) => [
    poly(
      [
        [1.5, 1.5],
        [13.5, 10],
        [10, 13.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M11.5 12L14 14.5'),
    poly(
      [
        [14.41, 12.18],
        [20.07, 17.84],
        [17.59, 20.32],
        [11.93, 14.66],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
  ],
  'muffin-tin': (p) => [
    rect(2.5, 5, 19, 14, R(2, p, 7)),
    round(7, 9.5, 2, p),
    round(12, 9.5, 2, p),
    round(17, 9.5, 2, p),
    round(7, 15, 2, p),
    round(12, 15, 2, p),
    round(17, 15, 2, p),
  ],
  'loaf-pan': (p) => [
    poly(
      [
        [6.5, 6],
        [21.5, 6],
        [17.5, 11],
        [2.5, 11],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [3.09, 10.72],
        [5, 18],
        [14.5, 18],
        [17.5, 11],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [20.91, 6.28],
        [19, 13],
        [14.5, 18],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'bundt-pan': (p) => [
    rect(2.5, 9, 19, 2.5, R(1, p, 1.25)),
    path('M4 11.5C4 16.5 6 20.5 9 20.5L15 20.5C18 20.5 20 16.5 20 11.5'),
    path('M9.5 9L10.5 4L13.5 4L14.5 9'),
    path('M8 11.5C8 15.5 8.5 18 10 20.5'),
    path('M16 11.5C16 15.5 15.5 18 14 20.5'),
    path('M12 11.5L12 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pastry-brush': P(6, ['brush'], swing(ALL, [11.75, 12.25], 10)),
  'dough-scraper': P(6, ['scrape'], swing(ALL, [12, 20.5], 7)),
  'cookie-cutter': P(3, ['stamp'], press(ALL, [12, 20], 1)),
  'cake-stand': P(4, ['settle'], lift([2, 3], [12, 7.75], 1)),
  'cake-server': P(3, ['serve'], lift(ALL, [12.03, 12.16], 1)),
  'muffin-tin': P(7, ['rattle'], rattle(ALL, [12, 12], 1)),
  'loaf-pan': P(3, ['rattle'], rattle(ALL, [12, 18], 1)),
  'bundt-pan': P(6, ['rattle'], rattle(ALL, [12, 20.5], 1)),
}
