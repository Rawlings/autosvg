// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'delivery-van': 'transport',
  'car-carrier': 'transport',
  'freight-train': 'transport',
  'dock-bollard': 'transport',
  'loading-dock': 'transport',
  'drop-box': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'delivery-van': (p) => [
    pline(
      [
        [5, 17.5],
        [2.5, 17.5],
        [2.5, 5],
        [13.5, 5],
        [13.5, 17.5],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [13.5, 8.5],
        [18, 8.5],
        [21.5, 13],
        [21.5, 17.5],
        [19, 17.5],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    round(7, 17.5, 2, p),
    round(17, 17.5, 2, p),
    path('M9 17.5L15 17.5'),
  ],
  'car-carrier': (p) => [
    pline(
      [
        [3.5, 10.5],
        [3.5, 8],
        [5.5, 7],
        [7, 4],
        [10.5, 4],
        [12, 7],
        [13.5, 8],
        [13.5, 10.5],
      ],
      [0, 1, 1, 1, 1, 1, 1, 0],
      p,
    ),
    path('M3.5 10.5L13.5 10.5'),
    path('M4 10.5L4 16.5'),
    pline(
      [
        [2.5, 16.5],
        [15.5, 16.5],
        [15.5, 10],
        [19, 10],
        [21.5, 13.5],
        [21.5, 16.5],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    round(7, 18.5, 2, p),
    round(18, 18.5, 2, p),
  ],
  'freight-train': (p) => [
    rect(2.5, 6.5, 8.5, 9, R(1, p, 4.25)),
    poly(
      [
        [13, 15.5],
        [13, 4.5],
        [17, 4.5],
        [17, 9.5],
        [21.5, 9.5],
        [21.5, 15.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M19.5 9.5L19.5 6'),
    path('M11 12.5L13 12.5'),
    round(7, 17.5, 2, p),
    round(17.5, 17.5, 2, p),
  ],
  'dock-bollard': (p) => [
    path('M8 18L8 9.5C6 9.5 5 8.5 5 7S8 4 12 4S19 5.5 19 7S18 9.5 16 9.5L16 18'),
    rect(5, 18, 14, 3, R(1, p, 1.5)),
    path('M8 11.5L16 11.5'),
  ],
  'loading-dock': (p) => [
    pline(
      [
        [3, 21],
        [3, 3.5],
        [21, 3.5],
        [21, 21],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    rect(7, 7.5, 10, 8, R(0.5, p, 4)),
    path('M7 11.5L17 11.5'),
    pline(
      [
        [7, 21],
        [7, 18],
        [17, 18],
        [17, 21],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
  'drop-box': (p) => [
    path('M5 21V8a7 5 0 0 1 14 0v13z'),
    path('M8 11L16 11'),
    path('M12 14L12 17.79'),
    pline(
      [
        [10, 16],
        [12, 18],
        [14, 16],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'delivery-van': P(5, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
  'car-carrier': P(6, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
  'freight-train': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'dock-bollard': P(3, ['press'], press(0, [12, 18], 1)),
  'loading-dock': P(4, ['press'], press([1, 2], [12, 7.5], 1)),
  'drop-box': P(4, ['press'], press(1, [12, 11], 1)),
}
