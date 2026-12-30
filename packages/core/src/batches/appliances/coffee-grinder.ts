// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'coffee-grinder': 'appliances',
  'drip-brewer': 'appliances',
  'pod-machine': 'appliances',
  'coffee-roaster': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'coffee-grinder': (p) => [
    poly(
      [
        [7, 2.5],
        [17, 2.5],
        [15, 8.5],
        [9, 8.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(5.5, 8.5, 13, 13, R(2.5, p, 6.5)),
    path('M9 21.5L9 15C9 14 9.8 13.5 10.5 13.5L13.5 13.5C14.2 13.5 15 14 15 15L15 21.5'),
    round(12, 11, 1, p),
  ],
  'drip-brewer': (p) => [
    path('M4 21.5L4 4C4 3 5 2.5 6 2.5L19 2.5L19 8L8 8L8 21.5'),
    path('M4 21.5L20 21.5'),
    poly(
      [
        [11, 8],
        [18, 8],
        [16.5, 11.5],
        [12.5, 11.5],
      ],
      [0.6, 0.6, 0.6, 0.6],
      p,
    ),
    path('M12 14L17 14C18.5 16 18 19 16.5 21.5L12.5 21.5C11 19 10.5 16 12 14Z'),
    path('M17.7 15.5C21 15.5 21 19 17.7 19'),
  ],
  'pod-machine': (p) => [
    path('M5 21.5L5 8C5 5 7 4 9.5 4L15 4C17.5 4 19 5.5 19 8L19 11L10 11L10 21.5'),
    path('M6.38 4.82L17 2.5'),
    path('M14.5 11L14.5 13'),
    poly(
      [
        [12, 16],
        [18, 16],
        [17, 21.5],
        [13, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3 21.5L21 21.5'),
  ],
  'coffee-roaster': (p) => [
    poly(
      [
        [6.5, 2.5],
        [13.5, 2.5],
        [11.5, 6],
        [8.5, 6],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    round(10, 11.5, 5.5, p),
    path('M12 9C14 11 11.5 14 8.5 14C6.5 12 9 9 12 9Z'),
    path('M12 9C11 11 9.5 11.5 8.5 14'),
    path('M15.5 11.5L19.5 11.5L19.5 3'),
    poly(
      [
        [3, 17.5],
        [17.5, 17.5],
        [16, 21.5],
        [4.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M17 19L21 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'coffee-grinder': P(4, ['rattle'], rattle(0, [12, 5.5], 0.8)),
  'drip-brewer': P(5, ['lift'], lift([3, 4], [15.63, 21.5], 1)),
  'pod-machine': P(5, ['press'], press(1, [6.38, 3.66], 1)),
  'coffee-roaster': P(7, ['swing'], swing([2, 3], [10, 11.5], 40)),
}
