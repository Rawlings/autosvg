// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'flooring-nailer': 'industry',
  'pull-bar': 'industry',
  'tapping-block': 'industry',
  'wet-saw': 'industry',
  'floor-grinder': 'industry',
  'moisture-barrier-film': 'industry',
  'screed-pump': 'industry',
  'seam-iron': 'industry',
  'linoleum-knife': 'industry',
  'chalk-reel': 'industry',
  'tile-stack': 'industry',
  'casement-window': 'industry',
  'sash-window': 'industry',
  'sliding-door': 'industry',
  'bifold-door': 'industry',
  'roller-shutter': 'industry',
  'sectional-door': 'industry',
  'revolving-door-drum': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'flooring-nailer': (p) => [
    poly(
      [
        [3, 16.5],
        [12.5, 16.5],
        [14.5, 20.5],
        [3, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(5, 7, 5.5, 9.5, R(1, p, 2.75)),
    rect(3.5, 3, 8.5, 4, R(2, p, 2)),
    poly(
      [
        [10.5, 12.5],
        [18, 5.5],
        [21, 8.5],
        [12.5, 16.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'pull-bar': (p) => [
    pline(
      [
        [8, 6],
        [8, 11.5],
        [20, 11.5],
        [20, 19],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [4, 15],
        [17, 15],
        [17, 20],
        [4, 20],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M11.71 7L17 7'),
    pline(
      [
        [14, 4.5],
        [11.5, 7],
        [14, 9.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'tapping-block': (p) => [
    pline(
      [
        [2.5, 14.5],
        [10.5, 14.5],
        [10.5, 19],
      ],
      [0, 0.5, 0],
      p,
    ),
    rect(10.5, 12.5, 9, 6.5, R(1.5, p, 3.25)),
    poly(
      [
        [10.33, 6.68],
        [15.96, 4.62],
        [17.67, 9.32],
        [12.04, 11.38],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M16.85 7.06L21.5 5.2'),
    path('M2.5 19L21.5 19'),
    path('M7 9L8.5 10.5'),
  ],
  'wet-saw': (p) => [
    pline(
      [
        [6.3, 13],
        [4.6, 12],
        [7, 10.3],
        [6, 8.5],
        [9, 8.3],
        [9, 6.2],
        [11.7, 7.5],
        [12.8, 5.7],
        [14.5, 8.2],
        [16.3, 7.2],
        [16.5, 10.2],
        [18.5, 10.2],
        [17.2, 13],
      ],
      [0, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0],
      p,
    ),
    round(12, 13, 2, p),
    path('M2.5 13L21 13'),
    pline(
      [
        [3.5, 16.5],
        [4.5, 20.5],
        [19, 20.5],
        [20, 16.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M19.8 2.5C18.8 3.9 18.1 4.8 18.1 5.8A1.7 1.7 0 0 0 21.5 5.8C21.5 4.8 20.8 3.9 19.8 2.5Z'),
  ],
  'floor-grinder': (p) => [
    rect(3, 16, 12, 4.5, R(2, p, 2.25)),
    rect(6, 10, 6, 6, R(1.5, p, 3)),
    pline(
      [
        [12, 13],
        [17.5, 4],
        [21, 4],
      ],
      [0, 1, 0],
      p,
    ),
    round(18, 18.5, 2, p),
    path('M15 18.5L16 18.5'),
  ],
  'moisture-barrier-film': (p) => [
    round(7.5, 15, 5, p),
    round(7.5, 15, 1.5, p),
    path('M7.5 20L21 20'),
    path('M16.5 4C14.5 6.8 13.3 8.5 13.3 10.3A3.2 3.2 0 0 0 19.7 10.3C19.7 8.5 18.5 6.8 16.5 4Z'),
  ],
  'screed-pump': (p) => [
    poly(
      [
        [3, 4],
        [13, 4],
        [11, 9],
        [5, 9],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(3, 9, 11, 7, R(1.5, p, 3.5)),
    round(8.5, 18, 2.5, p),
    path('M14 11.5C17 11.5 17.5 13.5 17.5 16S18.5 19.5 21 19.5'),
  ],
  'seam-iron': (p) => [
    poly(
      [
        [3, 20],
        [5, 16],
        [19, 16],
        [21, 20],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(6.5, 8, 10, 3.5, R(1.75, p, 1.75)),
    path('M9 11.5L9 16'),
    path('M14 11.5L14 16'),
    path('M16.5 9.75c3 0 4.5-2 4.5-6.25'),
  ],
  'linoleum-knife': (p) => [
    poly(
      [
        [2.02, 18.55],
        [9.8, 10.77],
        [12.98, 13.95],
        [5.2, 21.73],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M9.8 11.6L15.5 5C18 2.5 21 2.5 21 5.5C21 7.3 20.2 8.7 19 9.5C19.2 7 17.5 6.3 16 7.7L11.7 12.7'),
  ],
  'chalk-reel': (p) => [
    path('M8 6C4.7 6 2.5 8.5 2.5 11.5S4.7 17 8 17C12 17 14.5 14 17.5 11.5C14.5 9 12 6 8 6Z'),
    round(8, 11.5, 2, p),
    pline(
      [
        [8, 9.5],
        [8, 3],
        [11.5, 3],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [17.5, 11.5],
        [21.2, 11.5],
        [21.2, 15.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M2.5 20.5L21.5 20.5'),
  ],
  'tile-stack': (p) => [
    poly(
      [
        [12, 3.5],
        [21, 8],
        [12, 12.5],
        [3, 8],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [3, 8],
        [3, 16],
        [12, 20.5],
        [21, 16],
        [21, 8],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    pline(
      [
        [3, 12],
        [12, 16.5],
        [21, 12],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'casement-window': (p) => [
    rect(5, 3, 14, 17, R(1.5, p, 7)),
    poly(
      [
        [5, 3],
        [13, 6],
        [13, 17],
        [5, 20],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5 11.5L13 11.5'),
    path('M3 20L21 20'),
  ],
  'sash-window': (p) => [
    pline(
      [
        [5, 20],
        [5, 3],
        [19, 3],
        [19, 20],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M5 8.5L19 8.5M5 15.5L19 15.5'),
    path('M12 3L12 8.5'),
    path('M12 13.8L12 10.3M10 12L12 10.2L14 12'),
    path('M2.5 20L21.5 20'),
  ],
  'sliding-door': (p) => [
    rect(3, 3, 18, 18, R(1.5, p, 9)),
    path('M12 3L12 21'),
    path('M18.5 12L15.41 12'),
    pline(
      [
        [16.5, 10.5],
        [15, 12],
        [16.5, 13.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M8.5 10.5L8.5 13.5'),
  ],
  'bifold-door': (p) => [
    pline(
      [
        [3, 21],
        [3, 3],
        [21, 3],
        [21, 21],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    poly(
      [
        [3, 3],
        [9, 6],
        [9, 21],
        [3, 18],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [9, 6],
        [15, 3],
        [15, 18],
        [9, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 11L12 13'),
  ],
  'roller-shutter': (p) => [
    rect(3, 3, 18, 4.5, R(1.5, p, 2.25)),
    path('M4.5 7.5L4.5 21'),
    path('M19.5 7.5L19.5 21'),
    path('M4.5 11L19.5 11'),
    path('M4.5 14.5L19.5 14.5'),
    path('M4.5 18L19.5 18'),
  ],
  'sectional-door': (p) => [
    pline(
      [
        [3, 21],
        [3, 8.5],
        [12, 3.5],
        [21, 8.5],
        [21, 21],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [6.5, 21],
        [6.5, 10.5],
        [17.5, 10.5],
        [17.5, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M6.5 14L17.5 14'),
    path('M6.5 17.5L17.5 17.5'),
  ],
  'revolving-door-drum': (p) => [
    path('M3 7C4.5 4.2 7.8 3 12 3S19.5 4.2 21 7C19 8.3 16 9 12 9S5 8.3 3 7Z'),
    path('M3 7C3.8 11.5 3.8 16 3 20.5'),
    path('M21 7C20.2 11.5 20.2 16 21 20.5'),
    path('M12 9L12 21'),
    poly(
      [
        [12, 11.5],
        [7, 10.5],
        [7, 18],
        [12, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [12, 11.5],
        [17, 13],
        [17, 20],
        [12, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'flooring-nailer': P(4, ['press'], press(2, [7.75, 3], 1)),
  'pull-bar': P(4, ['rattle'], rattle(0, [14, 12.5], 1)),
  'tapping-block': P(6, ['swing'], swing([2, 3], [21.5, 5.2], -15)),
  'wet-saw': P(5, ['lift'], lift(4, [19.8, 5], 1)),
  'floor-grinder': P(5, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'moisture-barrier-film': P(4, ['lift'], lift(3, [16.5, 8.75], 1)),
  'screed-pump': P(4, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'seam-iron': P(5, ['press'], press(ALL, [12.31, 20], 0.8)),
  'linoleum-knife': P(2, ['rattle'], rattle(ALL, [11.92, 12.04], 1)),
  'chalk-reel': P(5, ['swing'], swing(2, [8, 11.5], 20)),
  'tile-stack': P(3, ['press'], press(0, [12, 8], 1)),
  'casement-window': P(4, ['pop'], pop([1, 2], [5, 11.5], 0.08)),
  'sash-window': P(5, ['lift'], lift([1, 3], [12, 12], 1.5)),
  'sliding-door': P(5, ['stagger'], ...stagger([2, 3], { x: -1.5, y: 0 })),
  'bifold-door': P(4, ['rattle'], rattle([1, 2, 3], [3, 12], 1)),
  'roller-shutter': P(6, ['lift'], lift([3, 4, 5], [12, 14.5], 1)),
  'sectional-door': P(4, ['lift'], lift([2, 3], [12, 15.75], 1)),
  'revolving-door-drum': P(6, ['rattle'], rattle([4, 5], [12, 15.28], 1)),
}
