// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'breast-pump': 'baby',
  'nursing-pillow': 'baby',
  'infant-scale': 'baby',
  'baby-monitor': 'baby',
  'teething-ring': 'baby',
  'baby-carrier': 'baby',
  'neonatal-warmer': 'baby',
  'nasal-aspirator': 'baby',
}

export const recipes: Record<string, Recipe> = {
  'breast-pump': (p) => [
    path('M5.5 3L11.5 7.5L17.5 7.5L17.5 11.5L11.5 11.5L5.5 15.5Z'),
    rect(11, 11.5, 8, 10, R(2.5, p, 4)),
    path('M12.5 7.5L12.5 6.5C12.5 3.8 16.5 3.8 16.5 6.5L16.5 7.5'),
    path('M15.5 16L19 16'),
  ],
  'nursing-pillow': (p) => [
    path(
      'M3 8.5C3 6 7.5 6 7.5 8.5C7.5 12.5 9.5 14.5 12 14.5S16.5 12.5 16.5 8.5C16.5 6 21 6 21 8.5C21 15.5 17 20 12 20S3 15.5 3 8.5Z',
    ),
    round(12, 7.5, 3, p),
  ],
  'infant-scale': (p) => [
    path('M3 8C4 11.5 7 12.5 12 12.5S20 11.5 21 8'),
    round(9, 7, 3, p),
    rect(5, 15, 14, 5.5, R(2, p, 2.75)),
    path('M12 12.5L12 15'),
    path('M10 17.75L14 17.75'),
  ],
  'baby-monitor': (p) => [
    rect(4.5, 9, 12, 12.5, R(3, p, 6)),
    path('M8 9L8 3'),
    round(10.5, 14, 3, p),
    path('M8 18.75L13 18.75'),
    path('M13.5 3C17 3 19.5 5.5 19.5 9'),
  ],
  'teething-ring': (p) => [
    round(12, 13.5, 8, p),
    round(12, 13.5, 3.5, p),
    path('M6.3 7.9C3.5 5.5 5.5 2.5 8 3S10.5 5 10.43 5.65'),
    path('M17.7 7.9C20.5 5.5 18.5 2.5 16 3S13.5 5 13.57 5.65'),
  ],
  'baby-carrier': (p) => [
    round(12, 5, 2.5, p),
    path('M5 21.5L5 13C5 10 8 8.5 12 8.5S19 10 19 13L19 21.5'),
    round(12, 12.5, 1.5, p),
    path('M8.5 16.5L15.5 16.5L15.5 17.5C15.5 19.5 14 21 12 21S8.5 19.5 8.5 17.5Z'),
    path('M8.5 16.5L5.25 11.6'),
    path('M15.5 16.5L18.75 11.6'),
  ],
  'neonatal-warmer': (p) => [
    path('M3.5 3L3.5 21.5'),
    path('M3.5 5L8.3 5'),
    poly(
      [
        [9.5, 3],
        [18.5, 3],
        [21, 7.5],
        [7, 7.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M11.5 10C10.5 11 12.5 12 11.5 13M16.5 10C15.5 11 17.5 12 16.5 13'),
    rect(7, 16, 14, 4.5, R(2, p, 2.25)),
  ],
  'nasal-aspirator': () => [
    path('M10 10L11.2 2.5L12.8 2.5L14 10C17 10.8 19 13 19 16C19 19.5 16 21.5 12 21.5S5 19.5 5 16C5 13 7 10.8 10 10Z'),
    path('M10 10L14 10'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'breast-pump': P(4, ['press'], press(2, [14.5, 7.5], 0.8)),
  'nursing-pillow': P(2, ['lift'], lift(1, [12, 7.5], 1)),
  'infant-scale': P(5, ['press'], press([0, 1], [12, 12.5], 0.8)),
  'baby-monitor': P(5, ['pulse'], pop(4, [13.5, 9], 0.15)),
  'teething-ring': P(4, ['rattle'], rattle(ALL, [12, 12.22], 0.8)),
  'baby-carrier': P(6, ['lift'], lift(2, [12, 12.5], 1)),
  'neonatal-warmer': P(5, ['flicker'], flicker(3, [14, 10])),
  'nasal-aspirator': P(2, ['press'], press(ALL, [12, 21.5], 0.8)),
}
