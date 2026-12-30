// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pulse, swing, wave } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  airship: 'transport',
  'wingsuit-flyer': 'transport',
  'cargo-drone': 'transport',
  'cable-ferry': 'transport',
  'inflatable-raft': 'transport',
  'pedal-boat': 'transport',
}

export const recipes: Record<string, Recipe> = {
  airship: (p) => [
    path('M2.5 11C4.5 7 8.5 5 13 5S21.5 7.5 21.5 11S17.5 17 13 17S4.5 15 2.5 11Z'),
    path('M2.61 11L21.5 11'),
    path('M5.28 7.53L3 4.5L7.5 4.5L9.96 5.32'),
    path('M5.28 14.47L3 17.5L7.5 17.5L9.96 16.68'),
    poly(
      [
        [10, 17],
        [16, 17],
        [15, 20.5],
        [11, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'wingsuit-flyer': (p) => [
    round(12, 5.5, 2.5, p),
    path(
      'M12 10.5C14.5 10.5 18.5 11.3 21.5 13.5C18.5 14 16.5 15 15.5 16.5L17 21C15.5 20 13.8 19.5 12 19.5S8.5 20 7 21L8.5 16.5C7.5 15 5.5 14 2.5 13.5C5.5 11.3 9.5 10.5 12 10.5Z',
    ),
  ],
  'cargo-drone': (p) => [
    path('M2.5 4L9.5 4'),
    path('M14.5 4L21.5 4'),
    pline(
      [
        [6, 4],
        [6, 8.5],
        [18, 8.5],
        [18, 4],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M10 8.5L10 12.5'),
    path('M14 8.5L14 12.5'),
    rect(7, 12.5, 10, 8, R(1.5, p, 4)),
    path('M12 12.5L12 15.5'),
  ],
  'cable-ferry': (p) => [
    path('M2.5 4.5L21.5 4.5'),
    path('M5.5 4.5L5.5 11.5'),
    path('M18.5 4.5L18.5 11.5'),
    rect(9, 7.5, 6, 4, R(1, p, 2)),
    poly(
      [
        [2.5, 11.5],
        [21.5, 11.5],
        [18.5, 15.5],
        [5.5, 15.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3 18.5C4.5 17.7 6 17.7 7.5 18.5S10.5 19.3 12 18.5S15 17.7 16.5 18.5S19.5 19.3 21 18.5'),
  ],
  'inflatable-raft': (p) => [
    rect(3, 2.5, 12, 19, R(6, p, 6)),
    rect(6, 6, 6, 12, R(3, p, 3)),
    path('M6 10L12 10'),
    path('M6 14L12 14'),
    path('M17.5 3.5L21.5 3.5'),
    path('M19.5 3.5L19.5 15.5'),
    rect(18, 15.5, 3, 6, R(1.5, p, 1.5)),
  ],
  'pedal-boat': (p) => [
    path('M2.5 12L21.5 12L19 15.5L5 15.5Z'),
    pline(
      [
        [5, 5],
        [6.5, 9.5],
        [10, 9.5],
        [10, 12],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12.5 12A4.5 4.5 0 0 1 21.5 12'),
    path('M17 7.5L17 12'),
    path('M13.8 8.8L17 12L20.2 8.8'),
    path('M3 18.5C4.5 17.7 6 17.7 7.5 18.5S10.5 19.3 12 18.5S15 17.7 16.5 18.5S19.5 19.3 21 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  airship: P(5, ['drift'], lift(ALL, [12, 12.5], 1)),
  'wingsuit-flyer': P(2, ['glide'], swing(ALL, [12, 12], 7)),
  'cargo-drone': P(7, ['hover'], lift(ALL, [12, 12.25], 1)),
  'cable-ferry': P(
    6,
    ['ferry'],
    on([1, 2, 3, 4], [12, 10], pulse(1, { x: 1.5 })),
    on(5, [12, 18.5], wave(1, { n: 2, x: 1 })),
  ),
  'inflatable-raft': P(7, ['paddle'], swing([4, 5, 6], [19.5, 9], 10), lift([0, 1, 2, 3], [9, 12], 0.8)),
  'pedal-boat': P(6, ['bob'], lift([0, 1, 2, 3, 4], [12, 10.25], 1)),
}
