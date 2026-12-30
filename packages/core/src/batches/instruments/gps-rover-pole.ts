// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'gps-rover-pole': 'instruments',
  'anemometer-handheld': 'instruments',
  'water-sampler': 'instruments',
  'depth-sounder': 'instruments',
}

export const recipes: Record<string, Recipe> = {
  'gps-rover-pole': (p) => [
    path('M3.5 7C3.5 1 14.5 1 14.5 7Z'),
    path('M9 7L9 21.5'),
    path('M9 13.5L13 13.5'),
    rect(13, 9.5, 8, 9, R(1.5, p, 4)),
    path('M15.5 12.5L18.5 12.5'),
  ],
  'anemometer-handheld': (p) => [
    round(12, 7.5, 4.5, p),
    dot(12, 7.5),
    path('M12 7.5C11 5.7 12 4.5 12 4.5M12 7.5C13.8 7 14.8 8.3 14.8 8.3M12 7.5C11.2 9.3 9.5 9.2 9.5 9.2'),
    path('M12 12L12 14'),
    rect(7.5, 14, 9, 7.5, R(2, p, 3.75)),
    path('M10 17L14 17'),
  ],
  'water-sampler': (p) => [
    rect(5.5, 2.5, 6, 3.5, R(1, p, 1.75)),
    path(
      'M6.5 6L6.5 8C4.5 9 3.5 10.5 3.5 12.5L3.5 19.5C3.5 20.7 4.3 21.5 5.5 21.5L11.5 21.5C12.7 21.5 13.5 20.7 13.5 19.5L13.5 12.5C13.5 10.5 12.5 9 10.5 8L10.5 6',
    ),
    path('M3.5 15C5.2 13.7 6.8 13.7 8.5 15S11.8 16.3 13.5 15'),
    path('M18 9C19.3 10.7 20.2 12 20.2 13.2A2.2 2.2 0 0 1 15.8 13.2C15.8 12 16.7 10.7 18 9Z'),
  ],
  'depth-sounder': (p) => [
    poly(
      [
        [4, 5.5],
        [20, 5.5],
        [17, 9],
        [7, 9],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [9, 5.5],
        [9, 2.5],
        [14, 2.5],
        [15.5, 5.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8.5 12C10.5 13.8 13.5 13.8 15.5 12'),
    path('M6 15C9.2 18 14.8 18 18 15'),
    pline(
      [
        [2.5, 21.5],
        [8, 20.5],
        [12, 21.5],
        [16.5, 20.5],
        [21.5, 21.5],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'gps-rover-pole': P(
    5,
    ['fix'],
    on(0, [9, 7], pulse(1, { y: -1, s: 0.06 })),
    on([3, 4], [17, 14], pulse(1, { t: 0.2, w: 0.8, x: 0.8 })),
  ),
  'anemometer-handheld': P(6, ['spin'], swing(2, [12, 7.5], 60)),
  'water-sampler': P(4, ['sample'], lift(3, [18, 12.2], 1.2), on(2, [8.5, 15], wave(1, { n: 2, x: 0.8 }))),
  'depth-sounder': P(
    5,
    ['ping'],
    on(2, [12, 12], pulse(1, { y: 1, w: 0.6 })),
    on(3, [12, 15], pulse(1, { y: 1, t: 0.3, w: 0.6 })),
  ),
}
