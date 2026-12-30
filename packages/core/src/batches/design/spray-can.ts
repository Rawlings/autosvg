// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'spray-can': 'design',
  'etching-needle': 'design',
  'wire-armature': 'design',
  'stone-chisel': 'design',
  loom: 'design',
  'portrait-painting': 'design',
  'landscape-painting': 'design',
  'still-life': 'design',
  triptych: 'design',
}

export const recipes: Record<string, Recipe> = {
  'spray-can': (p) => [
    rect(4.5, 9.5, 10, 12, R(2, p, 5)),
    path('M4.9 10.3C4.5 7.5 6.5 6 9.5 6S14.5 7.5 14.1 10.3'),
    rect(8, 2.5, 3, 3.5, R(0.5, p, 1.5)),
    path('M4.5 14L14.5 14'),
    path('M14.5 4L17.5 2.5M15 5.5H19M14.5 7L17.5 8.5'),
  ],
  'etching-needle': (p) => [
    poly(
      [
        [16.66, 3.22],
        [18.78, 5.34],
        [11, 13.12],
        [8.88, 11],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.51 11.11L4.28 17.72L10.89 12.49'),
    path('M10 20L19.5 20'),
    path('M13 16L18 16'),
  ],
  'wire-armature': (p) => [
    round(12, 5, 2.5, p),
    path('M12 7.5C14 9.5 10 10.5 12 12.5C13 13.5 12.5 14 12 14.5'),
    path('M4.5 9.5C7 12 9 10 12 10S17 12 19.5 9.5'),
    path('M12 14.5L8.5 18.5M12 14.5L15.5 18.5'),
    rect(5, 18.5, 14, 3, R(1, p, 1.5)),
  ],
  'stone-chisel': (p) => [
    poly(
      [
        [17.1, 2.66],
        [21.34, 6.9],
        [19.22, 9.03],
        [14.97, 4.78],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M16.04 5.84L18.16 7.96L10.73 15.39L8.61 13.27Z'),
    poly(
      [
        [8.61, 13.27],
        [10.73, 15.39],
        [7.9, 20.34],
        [3.66, 16.1],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M4 16.5L3 14.5'),
    path('M7.5 20L9.5 21'),
  ],
  loom: (p) => [
    rect(3, 2.5, 18, 3.5, R(1, p, 1.75)),
    rect(3, 18, 18, 3.5, R(1, p, 1.75)),
    path('M7 6V18M12 6V18M17 6V18'),
    path('M3.5 12C5 10 8 10 9.5 12S13 14 14.5 12S19 10 20.5 12'),
  ],
  'portrait-painting': (p) => [
    rect(4.5, 5.5, 15, 16, R(2, p, 7.5)),
    pline(
      [
        [8, 5.5],
        [12, 2.5],
        [16, 5.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    round(12, 11.5, 2.5, p),
    path('M7.5 21.5C7.5 18 9.5 16.5 12 16.5S16.5 18 16.5 21.5'),
  ],
  'landscape-painting': (p) => [
    rect(2.5, 7, 19, 14, R(2, p, 7)),
    pline(
      [
        [8, 7],
        [12, 3],
        [16, 7],
      ],
      [0, 0.5, 0],
      p,
    ),
    round(8, 11.5, 1.5, p),
    path('M2.5 19L9 14.5L13 17.5L16 14.5L21.5 19'),
  ],
  'still-life': (p) => [
    path('M2.5 21L21.5 21'),
    path('M5 21V12C5 10 6.5 10 6.5 8V3H9.5V8C9.5 10 11 10 11 12V21'),
    round(17.5, 17, 4, p),
    path('M17.5 13C17.5 11.5 18 10.5 19.5 10'),
  ],
  triptych: (p) => [
    path('M8 21V7.5C8 5 10 3 12 3S16 5 16 7.5V21z'),
    path('M8.1 6.52L2.5 8.5L2.5 21L8 21'),
    path('M15.9 6.52L21.5 8.5L21.5 21L16 21'),
    round(12, 10.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'spray-can': P(5, ['spray'], pop(4, [14.5, 5.5], 0.2)),
  'etching-needle': P(4, ['scratch'], rattle([0, 1], [11.22, 10.78], 1)),
  'wire-armature': P(5, ['swing'], swing([0, 1, 2, 3], [12, 18.5], 6)),
  'stone-chisel': P(5, ['tap'], press([0, 1, 2], [3.98, 20.02], 1)),
  loom: P(4, ['weave'], rattle(3, [12, 12], 1)),
  'portrait-painting': P(4, ['swing'], swing(ALL, [12, 2.63], 4)),
  'landscape-painting': P(4, ['swing'], swing(ALL, [12, 3.21], 4)),
  'still-life': P(4, ['pop'], pop([2, 3], [17.5, 21], 0.1)),
  triptych: P(4, ['pop'], pop([1, 2], [12, 13.76], 0.06)),
}
