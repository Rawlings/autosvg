// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'atom-orbital': 'science',
  'electron-shell': 'science',
  'ionic-bond': 'science',
  'element-tile': 'science',
  'chemical-drum': 'science',
  'beaker-tongs': 'science',
  'clay-triangle': 'science',
  'meker-burner': 'science',
  'hoffman-clamp': 'science',
  'boiling-tube': 'science',
}

export const recipes: Record<string, Recipe> = {
  'atom-orbital': (p) => [
    path('M10.59 10.59C8 9 6.5 7.5 6.5 6C6.5 4 9 2.5 12 2.5S17.5 4 17.5 6C17.5 7.5 16 9 13.41 10.59'),
    path('M10.59 13.41C8 15 6.5 16.5 6.5 18C6.5 20 9 21.5 12 21.5S17.5 20 17.5 18C17.5 16.5 16 15 13.41 13.41'),
    round(12, 12, 2, p),
  ],
  'electron-shell': (p) => [
    path(
      'M13.49 5.14C16.69 5.75 19.2 8.23 19.84 11.42C20.49 14.6 19.13 17.87 16.42 19.66C13.71 21.46 10.19 21.44 7.5 19.61M5.39 17.5C3.87 15.27 3.58 12.43 4.61 9.94C5.64 7.45 7.86 5.64 10.51 5.14',
    ),
    round(12, 13, 4, p),
    dot(12, 13),
    round(12, 5, 1.5, p),
    round(6.5, 18.5, 1.5, p),
  ],
  'ionic-bond': (p) => [
    round(7, 15.5, 4, p),
    round(17.5, 15.5, 4, p),
    path('M5 15.5L8.5 15.5'),
    path('M6.75 13.75L6.75 17.25'),
    path('M15.5 15.5L19 15.5'),
    path('M7 7.5C9.5 4 14.5 4 17 7.5M17 4.5v3h-3'),
  ],
  'element-tile': (p) => [
    rect(3.5, 3.5, 17, 17, R(2.5, p, 8.5)),
    path('M9 10L9 16.5'),
    path('M15 10L15 16.5'),
    path('M9 13.25L15 13.25'),
    path('M7 7L9.5 7'),
  ],
  'chemical-drum': (p) => [
    rect(5, 3, 14, 18, R(2, p, 7)),
    path('M5 6.5L19 6.5'),
    path('M5 17.5L19 17.5'),
    poly(
      [
        [12, 8.75],
        [15.25, 12],
        [12, 15.25],
        [8.75, 12],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'beaker-tongs': (p) => [
    path('M8.27 17.23L13 12C16 9.5 18 8 17.5 5.8C17 4 15.8 3 14 3'),
    path('M15.73 17.23L11 12C8 9.5 6 8 6.5 5.8C7 4 8.2 3 10 3'),
    round(6.5, 19, 2.5, p),
    round(17.5, 19, 2.5, p),
  ],
  'clay-triangle': (p) => [
    rect(8.5, 17.5, 7, 3, R(1.5, p, 1.5)),
    poly(
      [
        [4.95, 14.28],
        [8.45, 8.22],
        [11.05, 9.72],
        [7.55, 15.78],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [15.55, 8.22],
        [19.05, 14.28],
        [16.45, 15.78],
        [12.95, 9.72],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M2.5 19L8.5 19M15.5 19L21.5 19M3 20.7L6.3 15M9.7 9L13 3.3M21 20.7L17.7 15M14.3 9L11 3.3'),
  ],
  'meker-burner': (p) => [
    rect(5.5, 19, 13, 2.5, R(1, p, 1.25)),
    path('M10.5 19L10.5 11.5'),
    path('M13.5 19L13.5 11.5'),
    poly(
      [
        [7, 7.5],
        [17, 7.5],
        [15, 11.5],
        [9, 11.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9 5V3.5M12 5V2.5M15 5V3.5'),
  ],
  'hoffman-clamp': (p) => [
    rect(5, 7.5, 14, 14, R(2.5, p, 7)),
    path('M12 2.5L12 12.5'),
    path('M8 2.5L16 2.5'),
    path('M7.5 12.5L16.5 12.5'),
    round(12, 17, 2, p),
  ],
  'boiling-tube': (p) => [
    path('M6.5 3L17.5 3'),
    path('M8 3v14.5c0 2.2 1.8 4 4 4s4-1.8 4-4V3'),
    path('M8 10.5c1.3-1 2.7-1 4 0s2.7 1 4 0'),
    round(11, 14.5, 1.5, p),
    dot(13, 17.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'atom-orbital': P(3, ['pop'], pop(2, [12, 12], 0.2)),
  'electron-shell': P(5, ['swing'], swing([3, 4], [12, 13], 40)),
  'ionic-bond': P(6, ['lift'], lift(5, [12, 6], 1)),
  'element-tile': P(5, ['pop'], pop(ALL, [12, 12], 0.08)),
  'chemical-drum': P(4, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'beaker-tongs': P(4, ['swing'], swing([0, 3], [12, 13], 6), swing([1, 2], [12, 13], -6)),
  'clay-triangle': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'meker-burner': P(5, ['flicker'], flicker(4, [12, 5])),
  'hoffman-clamp': P(5, ['press'], press([1, 2, 3], [12, 2.5], 1.5)),
  'boiling-tube': P(5, ['stagger'], ...stagger([3, 4], { x: 0, y: -1.5 })),
}
