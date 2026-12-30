// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, lift, on, P, type PoseSpec, press, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'kensington-lock': 'computing',
  'monitor-arm': 'computing',
  'thermal-printer': 'computing',
  'flatbed-scanner': 'computing',
  'signature-pad': 'computing',
  'foot-pedal': 'computing',
  'smart-ring': 'computing',
  'smart-glasses': 'computing',
  'plotter-printer': 'computing',
  'presentation-clicker': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'kensington-lock': (p) => [
    rect(12.5, 9.5, 8, 8, R(2, p, 4)),
    path('M16.5 9.5L16.5 4.5M13.5 4.5L19.5 4.5'),
    dot(16.5, 13.5),
    path('M16.5 17.5C16.5 22.5 3.5 22 3.5 16C3.5 11 10.5 11 10.5 6.5A3.5 3.5 0 0 0 3.5 6.5'),
  ],
  'monitor-arm': (p) => [
    rect(9, 2.5, 12.5, 9, R(1.5, p, 4.5)),
    pline(
      [
        [15.25, 11.5],
        [9.5, 17.5],
        [4.5, 13],
      ],
      [0, 1, 0],
      p,
    ),
    path('M4.5 13L4.5 21'),
    path('M2.5 21L9 21'),
  ],
  'thermal-printer': (p) => [
    rect(3.5, 11, 17, 10, R(2.5, p, 5)),
    path('M7 11L7 3L9.5 4.75L12 3L14.5 4.75L17 3L17 11'),
    path('M9.5 8L14.5 8'),
    path('M7 16.5L17 16.5'),
  ],
  'flatbed-scanner': (p) => [
    rect(3, 14.5, 18, 6, R(1.5, p, 3)),
    poly(
      [
        [3, 12],
        [17, 4],
        [18.5, 6.5],
        [4.5, 14.5],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    path('M7 17.5L13 17.5'),
    dot(17, 17.5),
  ],
  'signature-pad': (p) => [
    rect(2.5, 4, 19, 16, R(2.5, p, 8)),
    path('M6 12.5C8 8.5 9.5 7.5 9.5 9.5S8 13.5 10 12.5S12 9.5 13 10.5S13 13 14.5 12.5S16.5 11 18 10.5'),
    path('M6 16L18 16'),
  ],
  'foot-pedal': (p) => [
    rect(2.5, 16, 19, 3.5, R(1, p, 1.75)),
    poly(
      [
        [3, 7],
        [4.5, 4],
        [20.5, 11.5],
        [19.5, 14],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M19 13.68L19 16'),
    path('M9 9.5L9 16'),
  ],
  'smart-ring': (p) => [
    round(10, 14, 7.5, p),
    round(10, 14, 5, p),
    path('M15 3a6 6 0 0 1 6 6'),
    path('M14.8 6A3.2 3.2 0 0 1 18 9.2'),
  ],
  'smart-glasses': (p) => [
    rect(3, 9.5, 8, 7, R(3, p, 3.5)),
    rect(13.5, 9.5, 8, 7, R(3, p, 3.5)),
    path('M11 12.5Q12 11 13.5 12.5'),
    path('M3 12.5L5 6.5'),
    path('M21.5 12.5L19 6.5'),
    path('M15.5 14L15.5 12L18.5 12'),
  ],
  'plotter-printer': (p) => [
    rect(2.5, 4, 19, 7.5, R(2, p, 3.75)),
    path('M5 11.5L5 20M19 11.5L19 20'),
    path('M8.5 11.5L8.5 18.5L15.5 18.5L15.5 11.5'),
    path('M10 15.5L11 14L12 15.5L13 14'),
    dot(18, 8),
  ],
  'presentation-clicker': (p) => [
    rect(7.5, 8, 9, 13.5, R(4.5, p, 4.5)),
    path('M11 11.5L9 13.5L11 15.5M13 11.5L15 13.5L13 15.5'),
    path('M12 2.5L12 5'),
    path('M7 3.5L8.5 5.5M17 3.5L15.5 5.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'kensington-lock': P(
    4,
    ['lock'],
    on(1, [16.5, 7], pulse(1, { t: 0, w: 0.7, y: 1 })),
    on(0, [16.5, 13.5], pulse(1, { t: 0.4, w: 0.6, s: 0.08 })),
  ),
  'monitor-arm': P(4, ['adjust'], swing(0, [15.25, 11.5], 8), on(1, [4.5, 13], wave(1, { n: 1, r: 4 }))),
  'thermal-printer': P(4, ['print'], lift([1, 2], [12, 11], 1.2)),
  'flatbed-scanner': P(4, ['scan'], on(2, [10, 17.5], pulse(1, { t: 0, w: 0.7, x: 1.5 })), swing(1, [4.5, 14.5], 6)),
  'signature-pad': P(
    3,
    ['sign'],
    on(1, [12, 10.63], pulse(1, { t: 0, w: 0.7, x: 1 })),
    on(2, [12, 16], pulse(1, { t: 0.4, w: 0.6, s: 0.06 })),
  ),
  'foot-pedal': P(4, ['stomp'], swing([1, 3], [19, 14], -8), press(0, [12, 17.75], 0.8)),
  'smart-ring': P(4, ['sense'], flicker([2, 3], [17.9, 6.1])),
  'smart-glasses': P(6, ['display'], flicker(5, [17, 13])),
  'plotter-printer': P(
    5,
    ['plot'],
    on(3, [11.5, 14.75], pulse(1, { t: 0, w: 0.6, y: 1 })),
    on(4, [18, 8], pulse(1, { t: 0.4, w: 0.6, s: 0.3 })),
  ),
  'presentation-clicker': P(4, ['click'], flicker([2, 3], [12, 4])),
}
