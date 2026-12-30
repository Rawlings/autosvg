// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'frozen-pipe': 'safety',
  'cracked-phone': 'safety',
  'spilled-drink': 'safety',
  'tripping-cable': 'safety',
  'smoke-damage': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'frozen-pipe': (p) => [
    rect(4.5, 6, 15, 6, R(1, p, 3)),
    rect(2.5, 4.5, 2, 9, R(1, p, 1)),
    rect(19.5, 4.5, 2, 9, R(1, p, 1)),
    poly(
      [
        [6, 12],
        [9.5, 12],
        [7.75, 19],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [10.5, 12],
        [14, 12],
        [12.25, 22],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [15, 12],
        [18, 12],
        [16.5, 17.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'cracked-phone': (p) => [
    rect(6, 2.5, 12, 19, R(2.5, p, 6)),
    path('M10 2.5L13 8L9.5 11.5L14 15L12 21.5'),
    path('M9.5 11.5L6 12.5'),
  ],
  'spilled-drink': () => [
    path('M7 9.5L18.2 3.7C20.1 3.4 21.7 8.5 20.5 10.5L10 16C7.5 16.8 5 10.5 7 9.5Z'),
    path('M7 9.5C9 8.7 12 15 10 16'),
    path('M9 16C7.5 17.5 3 17 3 19C3 20.5 5.5 21 8 21S10.5 20 13 20S17 20.5 17 19S14.5 17 12.5 17'),
  ],
  'tripping-cable': (p) => [
    round(17, 4.5, 2, p),
    path('M14.61 9.15L10.5 13'),
    pline(
      [
        [10.5, 13],
        [12, 16.5],
        [9.5, 19],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [10.5, 13],
        [6, 12],
        [3.5, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [14.45, 9.05],
        [18.5, 11.5],
        [20.5, 10],
      ],
      [0, 1, 0],
      p,
    ),
    path('M2.5 20.5L5.5 20.5C7.5 20.5 7.5 17.5 9.5 17.5S11 20.5 13.5 20.5L15.5 20.5'),
    rect(15.5, 18.5, 3.5, 3, R(1, p, 1.5)),
    path('M19 19.2L21.5 19.2M19 20.8L21.5 20.8'),
  ],
  'smoke-damage': (p) => [
    pline(
      [
        [3, 12.5],
        [8.5, 7.5],
        [14, 12.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [4.5, 11.1],
        [4.5, 19.5],
        [12.5, 19.5],
        [12.5, 11.1],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8.5 19.5L8.5 15.5'),
    path('M16.5 19C14.5 16.5 18.5 15 16.5 12S18.5 7.5 16.5 4.5'),
    path('M20.5 16C19 14 22 12.5 20.5 10S22 6.5 20.5 4.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'frozen-pipe': P(6, ['rattle'], rattle(ALL, [12, 4.5], 0.8)),
  'cracked-phone': P(3, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'spilled-drink': P(3, ['swing'], swing([0, 1], [20.91, 16.07], 4)),
  'tripping-cable': P(8, ['rattle'], rattle([0, 1, 2, 3, 4], [12, 10.75], 1)),
  'smoke-damage': P(5, ['lift'], lift([3, 4], [18.43, 11.75], 1)),
}
