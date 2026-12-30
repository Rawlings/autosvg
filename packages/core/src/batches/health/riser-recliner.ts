// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'riser-recliner': 'health',
  'mobility-scooter': 'health',
  'transfer-belt': 'health',
  'slide-board': 'health',
  'grab-bar': 'health',
  'shower-chair': 'health',
  'bath-board': 'health',
  'raised-toilet-seat': 'health',
  'walk-in-bathtub': 'health',
  'wheelchair-ramp': 'health',
}

export const recipes: Record<string, Recipe> = {
  'riser-recliner': () => [
    path('M4 6C4 4 5 3 6.5 3S9 4 9 6L10 12L19 12C20.5 12 21 13 21 14.5L21 17L6 17Z'),
    path('M8 17L8 20.5'),
    path('M18 17L18 20.5'),
    path('M6 20.5L20.5 20.5'),
    path('M16 3L16 8'),
    path('M13.5 5.5L16 3L18.5 5.5'),
  ],
  'mobility-scooter': (p) => [
    round(6, 17.5, 2.5, p),
    round(18.5, 17.5, 2.5, p),
    path('M8.5 17.5L16 17.5'),
    pline(
      [
        [18.5, 15],
        [16, 4],
        [13, 4],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [3, 7],
        [4, 12.5],
        [8, 12.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6 12.5L6 15'),
  ],
  'transfer-belt': (p) => [
    rect(2.5, 11, 19, 6, R(2, p, 3)),
    rect(9.5, 9.5, 5, 9, R(1.5, p, 2.5)),
    path('M12 9.5L12 18.5'),
    path('M4.5 11C4.5 4 9.5 4 9.5 11'),
    path('M14.5 11C14.5 4 19.5 4 19.5 11'),
  ],
  'slide-board': (p) => [
    poly(
      [
        [2.9, 7.87],
        [21.62, 11.17],
        [21.1, 14.13],
        [2.38, 10.83],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M4 13L4 21'),
    path('M9 14L9 21'),
    path('M17 16L17 21'),
    path('M7.5 4.5L16 6'),
    path('M13 3L16 6L12.5 8'),
  ],
  'grab-bar': (p) => [
    round(5, 9.5, 2.5, p),
    round(19, 9.5, 2.5, p),
    path('M5 12L5 14.5C5 16.2 6.3 17.5 8 17.5L16 17.5C17.7 17.5 19 16.2 19 14.5L19 12'),
  ],
  'shower-chair': (p) => [
    rect(4, 11, 16, 3, R(1.5, p, 1.5)),
    path('M6 14L5 21.5'),
    path('M18 14L19 21.5'),
    pline(
      [
        [7, 11],
        [7, 7],
        [17, 7],
        [17, 11],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M9 2.5L9 4'),
    path('M15 2.5L15 4M12 3L12 4.5'),
  ],
  'bath-board': (p) => [
    path('M4 12L4 16C4 18 5.5 19.5 7.5 19.5L16.5 19.5C18.5 19.5 20 18 20 16L20 12'),
    path('M2.5 12L21.5 12'),
    rect(8, 9, 11, 3, R(1, p, 1.5)),
    path('M6.93 19.46L6 21.5'),
    path('M17.07 19.46L18 21.5'),
    path('M4 12L4 5.5C4 4 5 3 6.5 3S9 4 9 5.5'),
  ],
  'raised-toilet-seat': (p) => [
    rect(4.5, 9, 15, 3.5, R(1.5, p, 1.75)),
    path('M6 15.5L18 15.5C18 18 15.5 19.5 12 19.5S6 18 6 15.5Z'),
    path('M7.5 12.5L7.5 15.5'),
    path('M16.5 12.5L16.5 15.5'),
    poly(
      [
        [9, 19],
        [8, 21.5],
        [16, 21.5],
        [15, 19],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9.5 5L12 2.5L14.5 5'),
  ],
  'walk-in-bathtub': (p) => [
    path('M2.5 8L6.5 8L6.5 18L10.5 18L10.5 8L21.5 8L21.5 17C21.5 19 20 20.5 18 20.5L6 20.5C4 20.5 2.5 19 2.5 17Z'),
    path('M8.5 12L8.5 14'),
    pline(
      [
        [17, 8],
        [17, 4.5],
        [14, 4.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'wheelchair-ramp': (p) => [
    poly(
      [
        [1.5, 21.5],
        [20.5, 21.5],
        [20.5, 17],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    round(8, 4, 1.5, p),
    pline(
      [
        [7.5, 6.5],
        [8, 11],
        [12.5, 11],
        [14.5, 14.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M6 8.5A4.5 4.5 0 1 0 12.5 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'riser-recliner': P(6, ['lift'], lift(0, [12.5, 17], 1)),
  'mobility-scooter': P(6, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'transfer-belt': P(5, ['pop'], pop(ALL, [12, 12.13], 0.08)),
  'slide-board': P(6, ['lift'], lift([4, 5], [11.75, 5.5], 1)),
  'grab-bar': P(3, ['press'], press(ALL, [12, 7], 1)),
  'shower-chair': P(6, ['flicker'], flicker([4, 5], [12, 2.5])),
  'bath-board': P(6, ['press'], press(2, [13.5, 10.5], 1)),
  'raised-toilet-seat': P(6, ['lift'], lift([0, 5], [12, 7.5], 1.2)),
  'walk-in-bathtub': P(3, ['press'], press(ALL, [12, 20.5], 1)),
  'wheelchair-ramp': P(4, ['lift'], lift([1, 2, 3], [9.15, 9.68], 1)),
}
