// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pulse, rattle, stagger, swing, wave } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'towel-warmer': 'appliances',
  'robot-vacuum': 'appliances',
  'stick-vacuum': 'appliances',
  'handheld-vacuum': 'appliances',
  'wet-dry-vacuum': 'appliances',
  'steam-mop': 'appliances',
  'carpet-cleaner': 'appliances',
  'window-robot': 'appliances',
  'doorbell-chime': 'appliances',
  'sewage-pump': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'towel-warmer': (p) => [
    rect(3.5, 2.5, 17, 17, R(2.5, p, 8.5)),
    path('M3.5 6.5L20.5 6.5'),
    round(9, 16, 2.5, p),
    round(15, 16, 2.5, p),
    round(12, 11, 2.5, p),
    path('M6.5 19.5L6.5 21.5'),
    path('M17.5 19.5L17.5 21.5'),
  ],
  'robot-vacuum': (p) => [
    round(13.5, 10.5, 8, p),
    round(13.5, 10.5, 2.5, p),
    path('M7.1 6C10.5 8 16.5 8 19.9 6'),
    path('M2.5 18.5L8.5 18.5M4 16L7 21M7 16L4 21'),
  ],
  'stick-vacuum': (p) => [
    poly(
      [
        [2.5, 20],
        [3, 17.5],
        [7, 16.5],
        [10, 19.5],
        [8.5, 21.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M7 18L13.5 10'),
    poly(
      [
        [16.32, 3.39],
        [20.15, 6.6],
        [14.68, 13.11],
        [10.85, 9.9],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M17.06 4.45L18.5 3C20 1.5 22.5 3.5 21.2 5.2L18.27 8.84'),
    path('M13.79 6.4L17.62 9.6'),
  ],
  'handheld-vacuum': (p) => [
    path('M10 9L18 9C20.5 9 21.5 11 21.5 13S20 17 17.5 17L10 17Z'),
    poly(
      [
        [10, 9],
        [2.5, 16],
        [2.5, 19],
        [6, 19],
        [10, 17],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M12.5 9L12.5 6.5C12.5 5.3 13.3 4.5 14.5 4.5L17.5 4.5C19.2 4.5 20 6 19.58 9.33'),
    path('M14 11.5L14 14.5'),
    path('M17 11.5L17 14.5'),
  ],
  'wet-dry-vacuum': (p) => [
    path('M3 8.5C3 1.5 14 1.5 14 8.5Z'),
    rect(3.5, 8.5, 10, 9.5, R(1.5, p, 4.75)),
    round(5.5, 19, 1.5, p),
    round(11.5, 19, 1.5, p),
    path('M13.5 14.5C18.5 14.5 14.5 4 18.5 4C20 4 20 5.5 20 7L20 18'),
    path('M18.5 18L21.5 18'),
  ],
  'steam-mop': (p) => [
    path('M9.5 2.5L14.5 2.5'),
    path('M12 2.5L12 8'),
    rect(9, 8, 6, 8, R(2.5, p, 3)),
    path('M12 16L12 18.5'),
    poly(
      [
        [3, 21.5],
        [5.5, 18.5],
        [18.5, 18.5],
        [21, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5.5 15c-1.2-1.2 1.2-2.3 0-3.5'),
    path('M18.5 15c-1.2-1.2 1.2-2.3 0-3.5'),
  ],
  'carpet-cleaner': (p) => [
    pline(
      [
        [3.5, 2.5],
        [7, 2.5],
        [11, 8],
      ],
      [0, 1, 0],
      p,
    ),
    rect(8.5, 8, 8, 9, R(3, p, 4)),
    path('M8.5 21.5L8.5 19C8.5 17.7 9.2 17 10.5 17L17.5 17C19.5 17 20.5 19 20.5 21.5Z'),
    round(5.5, 19.5, 2, p),
    path('M8.5 12.5L16.5 12.5'),
  ],
  'window-robot': (p) => [
    rect(2.5, 2.5, 19, 19, R(2, p, 9.5)),
    rect(5.5, 9, 13, 10, R(3.5, p, 5)),
    round(9.5, 14, 2, p),
    round(14.5, 14, 2, p),
    path('M12 9C12 5 17 7 17 2.5'),
    path('M5 7.5L7.5 5'),
  ],
  'doorbell-chime': (p) => [
    rect(4.5, 2.5, 15, 9.5, R(2.5, p, 4.75)),
    round(12, 7.5, 2, p),
    rect(7, 12, 3, 9.5, R(1.5, p, 1.5)),
    rect(14, 12, 3, 7, R(1.5, p, 1.5)),
  ],
  'sewage-pump': (p) => [
    rect(5, 8, 10, 11, R(2, p, 5)),
    pline(
      [
        [7.5, 8],
        [7.5, 5],
        [12.5, 5],
        [12.5, 8],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [15, 16],
        [19, 16],
        [19, 3.5],
      ],
      [0, 2, 0],
      p,
    ),
    path('M16.8 3.5L21.2 3.5'),
    path('M3.5 19L16.5 19'),
    path('M6 19L6 21.5'),
    path('M14 19L14 21.5'),
    path('M5 12.5L15 12.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'towel-warmer': P(7, ['rattle'], rattle([2, 3, 4], [12, 18.5], 0.8)),
  'robot-vacuum': P(
    4,
    ['spin'],
    on(3, [5.5, 18.5], wave(1, { n: 2, r: 30 })),
    on(1, [13.5, 10.5], pulse(1, { t: 0.3, w: 0.7, s: 0.12 })),
  ),
  'stick-vacuum': P(5, ['lift'], lift(ALL, [12.12, 21.37], 1)),
  'handheld-vacuum': P(5, ['rattle'], rattle(ALL, [12, 11.75], 0.8)),
  'wet-dry-vacuum': P(6, ['rattle'], rattle([0, 1], [8.5, 18], 0.8)),
  'steam-mop': P(7, ['lift'], ...stagger([5, 6], { x: 0, y: -1.2 })),
  'carpet-cleaner': P(5, ['swing'], swing(ALL, [5.5, 19.5], 5)),
  'window-robot': P(
    6,
    ['swing'],
    on([1, 2, 3], [12, 14], wave(1, { n: 2, x: 1.2 })),
    on(4, [17, 2.5], wave(1, { n: 2, r: 3 })),
  ),
  'doorbell-chime': P(4, ['rattle'], swing(2, [8.5, 12], 8), swing(3, [15.5, 12], -8)),
  'sewage-pump': P(8, ['rattle'], rattle([0, 1, 7], [10, 19], 0.8)),
}
