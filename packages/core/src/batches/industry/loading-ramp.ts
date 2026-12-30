// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'loading-ramp': 'industry',
  'yard-truck': 'industry',
  'box-truck': 'industry',
  'delivery-van-side': 'industry',
  'cargo-bike': 'industry',
  'container-crane': 'industry',
  'reach-stacker': 'industry',
  'straddle-carrier': 'industry',
  'gantry-scanner': 'industry',
  'sortation-chute': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'loading-ramp': (p) => [
    poly(
      [
        [3, 16.5],
        [15, 7.5],
        [21, 7.5],
        [21, 16.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M15 7.5L15 16.5'),
    poly(
      [
        [6, 14.25],
        [10.4, 10.95],
        [7.4, 6.95],
        [3, 10.25],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'yard-truck': (p) => [
    pline(
      [
        [3, 16],
        [3, 4.5],
        [10, 4.5],
        [10, 16],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M3 10L10 10'),
    path('M10 16L21 16'),
    poly(
      [
        [13, 16],
        [15, 13],
        [19, 13],
        [20, 16],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(6, 18, 2, p),
    round(17, 18, 2, p),
  ],
  'box-truck': (p) => [
    rect(2.5, 4.5, 11.5, 11, R(1.5, p, 5.5)),
    path('M14 8.5h4l3.5 4v3H13'),
    round(6.5, 18, 2.5, p),
    round(17, 18, 2.5, p),
  ],
  'delivery-van-side': (p) => [
    path('M4 16L3 16L3 6.5C3 5.7 3.7 5 4.5 5L15 5L20 10.5C20.6 11.1 21 11.8 21 12.7L21 16L19.47 16'),
    path('M8.97 16L14.5 16'),
    round(6.5, 16.5, 2.5, p),
    round(17, 16.5, 2.5, p),
    pline(
      [
        [14, 7.5],
        [14, 11],
        [18, 11],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'cargo-bike': (p) => [
    round(6, 15.5, 3, p),
    round(19, 16.5, 2.5, p),
    rect(11.5, 6.5, 6, 6, R(1.5, p, 3)),
    poly(
      [
        [6, 15.5],
        [8.5, 9.5],
        [11.5, 15.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [8.52, 10.2],
        [7.5, 5],
        [10, 5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M11.12 15.26L19 16.5'),
  ],
  'container-crane': (p) => [
    pline(
      [
        [5, 19],
        [8, 2],
        [11, 19],
      ],
      [0, 1, 0],
      p,
    ),
    path('M2.5 5L21.5 5'),
    path('M17 5L17 10'),
    rect(13, 10, 8, 5, R(1, p, 2.5)),
    path('M3 19L13 19'),
  ],
  'reach-stacker': (p) => [
    path('M4 11L17 4'),
    path('M17 4L17 8'),
    rect(13, 8, 8, 5, R(1, p, 2.5)),
    poly(
      [
        [3, 16],
        [3, 11],
        [9, 11],
        [11, 16],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(6, 18.5, 2.5, p),
    round(14.5, 18.5, 2.5, p),
    path('M8.5 16L12 16'),
  ],
  'straddle-carrier': (p) => [
    pline(
      [
        [4, 18],
        [4, 4],
        [20, 4],
        [20, 18],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    rect(7.5, 9, 9, 6, R(1, p, 3)),
    path('M12 4L12 9'),
    round(4.5, 19.5, 1.5, p),
    round(19.5, 19.5, 1.5, p),
  ],
  'gantry-scanner': (p) => [
    rect(3, 3, 18, 4, R(1.5, p, 2)),
    path('M4.5 7v13M19.5 7v13'),
    path('M9.5 7L7 12'),
    path('M14.5 7L17 12'),
    rect(8.5, 14, 7, 6, R(1, p, 3)),
    path('M2.5 20L21.5 20'),
  ],
  'sortation-chute': (p) => [
    pline(
      [
        [3, 4],
        [9, 4],
        [16, 18],
        [21, 18],
      ],
      [0, 3, 3, 0],
      p,
    ),
    pline(
      [
        [3, 9],
        [6, 9],
        [13, 21],
        [21, 21],
      ],
      [0, 3, 3, 0],
      p,
    ),
    rect(13, 6, 6, 6, R(1.5, p, 3)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'loading-ramp': P(3, ['rattle'], rattle(2, [6.7, 10.6], 0.9)),
  'yard-truck': P(6, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'box-truck': P(4, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'delivery-van-side': P(5, ['rattle'], rattle(ALL, [12, 19], 0.8)),
  'cargo-bike': P(6, ['rattle'], rattle(ALL, [12.25, 19], 0.8)),
  'container-crane': P(5, ['swing'], swing([2, 3], [17, 5], 6)),
  'reach-stacker': P(7, ['lift'], lift([1, 2], [17, 8.5], 1.2)),
  'straddle-carrier': P(5, ['lift'], lift(1, [12, 12], 1)),
  'gantry-scanner': P(6, ['press'], press([2, 3], [12, 7], 1)),
  'sortation-chute': P(3, ['rattle'], rattle(2, [16, 9], 0.9)),
}
