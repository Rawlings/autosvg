// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  centrifuge: 'science',
  'centrifuge-tube': 'science',
  'microcentrifuge-tube': 'science',
  'vortex-mixer': 'science',
  'magnetic-stirrer': 'science',
  'hot-plate': 'science',
  micropipette: 'science',
  'pipette-tip-box': 'science',
}

export const recipes: Record<string, Recipe> = {
  centrifuge: (p) => [
    path('M5 10c0-8 14-8 14 0'),
    rect(2.5, 10, 19, 11, R(2.5, p, 5.5)),
    round(7, 15.5, 1.5, p),
    path('M12 15.5L17.5 15.5'),
    path('M10 6.5L14 6.5'),
  ],
  'centrifuge-tube': (p) => [
    rect(7, 2.5, 10, 4, R(1, p, 2)),
    path('M8.5 6.5L8.5 15.5L11 21C11.4 21.8 12.6 21.8 13 21L15.5 15.5L15.5 6.5'),
    path('M8.5 10.5L11.5 10.5'),
    path('M8.5 14.5L11.5 14.5'),
  ],
  'microcentrifuge-tube': (p) => [
    rect(3.5, 7, 11, 3, R(1, p, 1.5)),
    path('M5 10L5 15.5L8 21.5L10 21.5L13 15.5L13 10'),
    path('M14.5 8L16.5 8C18 8 18.5 7 18.5 5.5L18.5 5.5'),
    rect(13.5, 2.5, 7, 3, R(1, p, 1.5)),
  ],
  'vortex-mixer': (p) => [
    rect(4, 14, 16, 7.5, R(2.5, p, 3.75)),
    path('M8 14L7.5 11.5L16.5 11.5L16 14'),
    path('M9.5 11.5L11 3.5L16 4.5L13.5 11.5'),
    dot(8, 17.5),
    path('M12 17.5L16 17.5'),
    path('M4.5 5C3.5 7 3.5 9 4.5 11M19.5 5C20.5 7 20.5 9 19.5 11'),
  ],
  'magnetic-stirrer': (p) => [
    path('M6 3L18 3M7.5 3L7.5 12.5A1.5 1.5 0 0 0 9 14L15 14A1.5 1.5 0 0 0 16.5 12.5L16.5 3'),
    rect(9.5, 9.5, 5, 2, R(1, p, 1)),
    rect(3, 14, 18, 7.5, R(2, p, 3.75)),
    round(7.5, 18, 1.5, p),
    path('M13 17.8L17 17.8'),
  ],
  'hot-plate': (p) => [
    rect(3, 11.5, 18, 3, R(1, p, 1.5)),
    rect(4.5, 14.5, 15, 7, R(2, p, 3.5)),
    round(9, 18, 1.5, p),
    round(15, 18, 1.5, p),
    path('M7 8.5C5.5 6.7 8.5 5.3 7 3.5M12 8.5C10.5 6.7 13.5 5.3 12 3.5M17 8.5C15.5 6.7 18.5 5.3 17 3.5'),
  ],
  micropipette: (p) => [
    rect(8, 2.5, 4, 3, R(1, p, 1.5)),
    path('M7 5.5L13 5.5L13 14L11.5 16L8.5 16L7 14Z'),
    path('M13 7L15.5 7C17 7 17 10 15.5 10.5'),
    path('M9 16L9.5 21.5L10.5 21.5L11 16'),
    path('M7 9.5L13 9.5'),
  ],
  'pipette-tip-box': (p) => [
    rect(3, 12, 18, 9.5, R(2, p, 4.75)),
    poly(
      [
        [4.5, 3.5],
        [8.5, 3.5],
        [7.5, 12],
        [5.5, 12],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [10, 3.5],
        [14, 3.5],
        [13, 12],
        [11, 12],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [15.5, 3.5],
        [19.5, 3.5],
        [18.5, 12],
        [16.5, 12],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M3 16L21 16'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  centrifuge: P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'centrifuge-tube': P(4, ['rattle'], rattle(ALL, [12, 12.05], 0.8)),
  'microcentrifuge-tube': P(4, ['swing'], swing([2, 3], [14.5, 8], 12)),
  'vortex-mixer': P(6, ['rattle'], rattle(2, [12.75, 7.5], 1)),
  'magnetic-stirrer': P(5, ['swing'], swing(1, [12, 10.5], 25)),
  'hot-plate': P(5, ['flicker'], flicker(4, [12, 8.5])),
  micropipette: P(5, ['press'], press(0, [10, 2.5], 1.2)),
  'pipette-tip-box': P(5, ['lift'], lift([1, 2, 3], [12, 12], 1)),
}
