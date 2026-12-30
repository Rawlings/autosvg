// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  lanyard: 'fashion',
  'round-glasses': 'fashion',
  'luggage-strap': 'fashion',
  'umbrella-stand': 'fashion',
  'watch-strap': 'fashion',
  'hoop-earring': 'fashion',
  'drop-earring': 'fashion',
  'chandelier-earring': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  lanyard: (p) => [
    path('M12 14C8.5 11.5 4.5 9 4.5 6C4.5 3.5 8 2.5 12 2.5S19.5 3.5 19.5 6C19.5 9 15.5 11.5 12 14Z'),
    path('M12 10C10 8.8 8 7.5 8 6.5C8 5.6 10 5.5 12 5.5S16 5.6 16 6.5C16 7.5 14 8.8 12 10Z'),
    rect(10, 14, 4, 3, R(1, p, 1.5)),
    path('M12 17V18.5C14.5 18.5 14.5 21.5 12 21.5C10.5 21.5 9.8 20.5 10 19.5'),
  ],
  'round-glasses': (p) => [
    round(7, 14, 4, p),
    round(17, 14, 4, p),
    path('M10.88 13C11.5 12 12.5 12 13.12 13'),
    pline(
      [
        [3, 14],
        [5, 7],
        [7, 6],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [21, 14],
        [19, 7],
        [17, 6],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'luggage-strap': (p) => [
    path('M9 6V3H15V6'),
    rect(4.5, 6, 15, 15.5, R(2.5, p, 7.5)),
    path('M2.5 12L21.5 12'),
    path('M2.5 16L21.5 16'),
    rect(9.5, 11, 5, 6, R(1, p, 2.5)),
  ],
  'umbrella-stand': (p) => [
    poly(
      [
        [5, 14],
        [17, 14],
        [15.5, 21.5],
        [6.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [5.5, 7],
        [10.5, 7],
        [9, 14],
        [7, 14],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8 7L8 4.5C8 2 4.5 2 4.5 4.5'),
    path('M13 14L15.5 5C16.2 2.3 19.8 3.2 19 6'),
  ],
  'watch-strap': (p) => [
    rect(4.5, 2.5, 8, 6, R(2, p, 3)),
    path('M8.5 2.5L8.5 6.5'),
    poly(
      [
        [6, 8.5],
        [11, 8.5],
        [11, 21.5],
        [6, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [15, 21.5],
        [15, 6],
        [17.5, 2.5],
        [20, 6],
        [20, 21.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    dot(17.5, 9),
    dot(17.5, 13),
    dot(17.5, 17),
  ],
  'hoop-earring': () => [
    path(
      'M9.5 3.5C5.5 4.5 3.5 8 3.5 12C3.5 17 7 21 12 21S20.5 17 20.5 12C20.5 8 18.5 4.5 14.5 3.5C16 5.5 17 8 17 10.5C17 13.5 15 16 12 16S7 13.5 7 10.5C7 8 8 5.5 9.5 3.5Z',
    ),
    path('M9.5 3.5L14.5 3.5'),
  ],
  'drop-earring': () => [
    path('M7.5 7.5C7.5 4 8.5 2.5 10 2.5S12 4 12 5.5V9.5'),
    path('M12 9.5C13.5 12.5 17 14.5 17 17C17 19.8 14.8 21.5 12 21.5S7 19.8 7 17C7 14.5 10.5 12.5 12 9.5Z'),
  ],
  'chandelier-earring': (p) => [
    path('M9 5C9 3.5 10 2.5 11 2.5S12 3.5 12 4.5V6.5'),
    path('M12 6.5C11 10 8 12 4.5 13.5C8 15 16 15 19.5 13.5C16 12 13 10 12 6.5Z'),
    path('M7 14.2L7 17'),
    path('M12 14.6L12 18'),
    path('M17 14.2L17 17'),
    round(7, 18.5, 1.5, p),
    round(12, 19.5, 1.5, p),
    round(17, 18.5, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  lanyard: P(4, ['swing'], swing(ALL, [12, 2.5], 4)),
  'round-glasses': P(5, ['bounce'], lift(ALL, [12, 12], 1)),
  'luggage-strap': P(5, ['bounce'], lift(ALL, [12, 21.5], 1)),
  'umbrella-stand': P(4, ['swing'], swing([1, 2, 3], [11, 14], 5)),
  'watch-strap': P(7, ['swing'], swing(ALL, [12.25, 12], 4)),
  'hoop-earring': P(2, ['swing'], swing(ALL, [12, 3.5], 8)),
  'drop-earring': P(2, ['swing'], swing(ALL, [12, 2.5], 8)),
  'chandelier-earring': P(8, ['swing'], swing(ALL, [12, 2.5], 6)),
}
