// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'usb-c-connector': 'connectivity',
  'micro-usb-connector': 'connectivity',
  'audio-jack': 'connectivity',
  'coaxial-connector': 'connectivity',
  'fiber-connector': 'connectivity',
  'hdmi-port': 'connectivity',
  'displayport-connector': 'connectivity',
}

export const recipes: Record<string, Recipe> = {
  'usb-c-connector': (p) => [
    rect(6.5, 3, 11, 6, R(3, p, 3)),
    rect(4, 9, 16, 9, R(2.5, p, 4.5)),
    path('M12 18L12 21.5'),
    path('M9.5 6L14.5 6'),
  ],
  'micro-usb-connector': (p) => [
    poly(
      [
        [2.5, 9],
        [21.5, 9],
        [21.5, 14],
        [18, 18.5],
        [6, 18.5],
        [2.5, 14],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(7, 12, 10, 3, R(0.75, p, 1.5)),
    rect(6, 6, 3, 3, R(0.5, p, 1.5)),
    rect(15, 6, 3, 3, R(0.5, p, 1.5)),
  ],
  'audio-jack': (p) => [
    rect(10, 2.5, 4, 9, R(2, p, 2)),
    path('M10 6L14 6'),
    path('M10 8.5L14 8.5'),
    rect(8, 11.5, 8, 6.5, R(1.5, p, 3.25)),
    path('M12 18L12 21.5'),
  ],
  'coaxial-connector': (p) => [
    round(12, 12, 7, p),
    round(12, 12, 3.5, p),
    dot(12, 12),
    rect(2, 10, 3, 4, R(0.75, p, 1.5)),
    rect(19, 10, 3, 4, R(0.75, p, 1.5)),
  ],
  'fiber-connector': (p) => [
    rect(2.5, 8.5, 4, 3, R(0.75, p, 1.5)),
    rect(6.5, 6, 7, 8, R(1.5, p, 3.5)),
    poly(
      [
        [13.5, 7],
        [18.5, 8.5],
        [18.5, 11.5],
        [13.5, 13],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M16 7.77L16 12.23'),
    path('M18.5 10C20.5 10 21.5 11.5 21.5 14C21.5 18.5 18 21 12 21'),
    pline(
      [
        [8, 6],
        [9, 3.5],
        [13, 3.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'hdmi-port': (p) => [
    poly(
      [
        [2.5, 7],
        [21.5, 7],
        [21.5, 13],
        [18, 17],
        [6, 17],
        [2.5, 13],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7 11L17 11'),
  ],
  'displayport-connector': (p) => [
    poly(
      [
        [3, 7],
        [21, 7],
        [21, 17],
        [7, 17],
        [3, 13],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7.5 12L16.5 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'usb-c-connector': P(4, ['plug'], lift(ALL, [12, 12.25], 1.2)),
  'micro-usb-connector': P(4, ['plug'], lift(ALL, [12, 12.25], 1.2)),
  'audio-jack': P(5, ['plug'], lift(ALL, [12, 12], 1.2)),
  'coaxial-connector': P(5, ['screw'], on([3, 4], [12, 12], wave(1, { n: 1, r: 20 }))),
  'fiber-connector': P(6, ['transmit'], on(0, [4.5, 10], pulse(1, { t: 0, w: 0.6, x: -1 }))),
  'hdmi-port': P(2, ['connect'], press(1, [12, 11], 1)),
  'displayport-connector': P(2, ['connect'], press(1, [12, 12], 1)),
}
