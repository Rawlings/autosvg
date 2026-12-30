// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'spear-gun': 'sport',
  'dive-flag': 'sport',
  'surf-leash': 'sport',
  'surf-wax': 'sport',
  bodyboard: 'sport',
  'water-ski': 'sport',
  'tow-rope': 'sport',
  kiteboard: 'sport',
}

export const recipes: Record<string, Recipe> = {
  'spear-gun': (p) => [
    path('M2.5 9L21.09 9'),
    pline(
      [
        [18.5, 6],
        [21.5, 9],
        [18.5, 12],
      ],
      [0, 1, 0],
      p,
    ),
    rect(5, 9, 11.5, 3, R(1, p, 1.5)),
    path('M7 12L5 18L8.5 18L10.5 12'),
    path('M16.5 10.5C17 14.5 13 15.5 10 12'),
  ],
  'dive-flag': (p) => [
    path('M4.5 21.5L4.5 2.5'),
    rect(4.5, 4, 15.5, 11, R(1, p, 5.5)),
    path('M4.5 4L16 15'),
    path('M8.5 4L19.71 14.71'),
  ],
  'surf-leash': (p) => [
    rect(3, 3.5, 8, 6, R(2.5, p, 3)),
    path('M8 3.5L8 9.5'),
    path('M7 9.5C7 14 17 9 17 13s-10 1-10 4.5 8 2.5 10.5 1.5'),
    round(19.5, 18.5, 2, p),
  ],
  'surf-wax': () => [
    path('M4 9.5C4 8 7.5 6.5 12 6.5s8 1.5 8 3-3.5 3-8 3-8-1.5-8-3z'),
    path('M4 9.5v5c0 1.5 3.5 3 8 3s8-1.5 8-3v-5'),
    path('M8.5 9.5c1.2-1.2 2.3-1.2 3.5 0s2.3 1.2 3.5 0'),
  ],
  bodyboard: (p) => [
    path(
      'M9 2.5L15 2.5C17.5 2.5 19 4.5 19 7.5L17.5 21.5C16 19.5 14 18.5 12 18.5S8 19.5 6.5 21.5L5 7.5C5 4.5 6.5 2.5 9 2.5Z',
    ),
    round(12, 7.5, 1.5, p),
    path('M12 9C12 12 15 11.5 15 14.5'),
  ],
  'water-ski': () => [
    path('M3 12.5L18 12.5C20 12.5 21.5 11 21.5 8.5'),
    path('M7.5 12.5L7.5 5.5L11 5.5L11 8C11 9 14.5 9.5 14.5 11L14.5 12.5'),
    path('M3 17C4.5 15.5 6 15.5 7.5 17S10.5 18.5 12 17S15 15.5 16.5 17S19.5 18.5 21 17'),
  ],
  'tow-rope': (p) => [
    rect(4.5, 17.5, 15, 3.5, R(1.7, p, 1.75)),
    path('M7 17.5L12 10.5L17 17.5'),
    path('M12 10.5L12 3.5'),
  ],
  kiteboard: (p) => [
    path('M3 10C4 5.5 7.5 3 12 3S20 5.5 21 10C18.5 8 15.5 7 12 7S5.5 8 3 10Z'),
    path('M3.5 9.5L10 17'),
    path('M20.5 9.5L14 17'),
    rect(5, 18.5, 14, 3, R(1.5, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'spear-gun': P(5, ['press'], press(ALL, [2.5, 12], 1)),
  'dive-flag': P(4, ['flicker'], flicker([1, 2, 3], [4.5, 9.5])),
  'surf-leash': P(4, ['swing'], swing([2, 3], [7, 9.5], 6)),
  'surf-wax': P(3, ['press'], press(ALL, [12, 17.5], 1)),
  bodyboard: P(3, ['lift'], lift(ALL, [12, 21.5], 1)),
  'water-ski': P(3, ['lift'], lift([0, 1], [12.25, 12.5], 1)),
  'tow-rope': P(3, ['swing'], swing([0, 1], [12, 10.5], 8)),
  kiteboard: P(4, ['swing'], swing(0, [12, 18], 8)),
}
