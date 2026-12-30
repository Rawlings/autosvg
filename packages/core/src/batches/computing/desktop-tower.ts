// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'desktop-tower': 'computing',
  'server-rack': 'computing',
  motherboard: 'computing',
  'processor-fan': 'computing',
  'memory-stick': 'computing',
  'graphics-card': 'computing',
  'usb-drive': 'computing',
  'usb-cable': 'computing',
  'hdmi-cable': 'computing',
  'ethernet-cable': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'desktop-tower': (p) => [
    rect(6.5, 3, 11, 18, R(2, p, 5.5)),
    path('M9.5 6.5L14.5 6.5'),
    path('M9.5 9.5L14.5 9.5'),
    round(12, 16.5, 1.5, p),
  ],
  'server-rack': (p) => [
    path('M4 2.5L4 21.5'),
    path('M20 2.5L20 21.5'),
    rect(4, 4, 16, 6.5, R(1.5, p, 3.25)),
    rect(4, 13.5, 16, 6.5, R(1.5, p, 3.25)),
    dot(7.5, 7),
    dot(7.5, 17),
    path('M12.5 7L16.5 7'),
    path('M12.5 17L16.5 17'),
  ],
  motherboard: (p) => [
    rect(2.5, 2.5, 19, 19, R(2, p, 9.5)),
    rect(6.5, 6.5, 6, 6, R(0.5, p, 3)),
    path('M8.25 6.5V5M10.75 6.5V5M8.25 12.5V14M10.75 12.5V14M6.5 8.25H5M6.5 10.75H5M12.5 8.25H14M12.5 10.75H14'),
    path('M17.5 6L17.5 13'),
    path('M6 18L13 18'),
    dot(17.5, 17.5),
  ],
  'processor-fan': (p) => [
    rect(3.5, 3.5, 17, 17, R(3, p, 8.5)),
    round(12, 12, 2, p),
    path('M12 10C11 8 12 6 14.5 6.5M14 12c2-1 4 0 3.5 2.5M12 14c1 2 0 4-2.5 3.5M10 12c-2 1-4 0-3.5-2.5'),
  ],
  'memory-stick': (p) => [
    path(
      'M2.5 7C2.5 6 3 5.5 4 5.5L20 5.5C21 5.5 21.5 6 21.5 7L21.5 9C20 9 20 12 21.5 12L21.5 15.5L2.5 15.5L2.5 12C4 12 4 9 2.5 9Z',
    ),
    rect(5.5, 9, 3, 3, R(0.5, p, 1.5)),
    rect(10.5, 9, 3, 3, R(0.5, p, 1.5)),
    rect(15.5, 9, 3, 3, R(0.5, p, 1.5)),
    path('M4.5 15.5L4.5 18.5M7 15.5L7 18.5M9.5 15.5L9.5 18.5M14.5 15.5L14.5 18.5M17 15.5L17 18.5M19.5 15.5L19.5 18.5'),
  ],
  'graphics-card': (p) => [
    path('M3 4L3 20'),
    rect(3, 6, 18, 11, R(2, p, 5.5)),
    round(9, 11.5, 3, p),
    round(16.5, 11.5, 2, p),
    pline(
      [
        [7, 17],
        [7, 19.5],
        [13, 19.5],
        [13, 17],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'usb-drive': (p) => [
    poly(
      [
        [11.29, 6.34],
        [17.66, 12.71],
        [8.11, 22.25],
        [1.75, 15.89],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    poly(
      [
        [16.95, 2.81],
        [21.19, 7.05],
        [16.6, 11.65],
        [12.35, 7.4],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M16.67 5.64L15.54 6.77M18.36 7.33L17.23 8.46'),
    round(7.403805922287441, 16.59619407771256, 1, p),
  ],
  'usb-cable': (p) => [
    rect(4, 9, 7, 7, R(1.5, p, 3.5)),
    pline(
      [
        [5, 9],
        [5, 3.5],
        [10, 3.5],
        [10, 9],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    rect(13, 9, 7, 7, R(1.5, p, 3.5)),
    pline(
      [
        [14.5, 9],
        [14.5, 5],
        [18.5, 5],
        [18.5, 9],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M7.5 16C7.5 22.5 16.5 22.5 16.5 16'),
    dot(6.5, 6),
    dot(8.5, 6),
  ],
  'hdmi-cable': (p) => [
    path('M4 5.5L20 5.5L20 9L17 12L7 12L4 9Z'),
    path('M8 8.5L16 8.5'),
    pline(
      [
        [9, 12],
        [9, 14.5],
        [15, 14.5],
        [15, 12],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 14.5L12 18.5'),
  ],
  'ethernet-cable': (p) => [
    rect(4.5, 3, 10, 10.5, R(1, p, 5)),
    path('M7 3v3.5M9.5 3v3.5M12 3v3.5'),
    rect(8, 9.5, 3, 4, R(0.5, p, 1.5)),
    pline(
      [
        [6.5, 13.5],
        [7.5, 17],
        [11.5, 17],
        [12.5, 13.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M9.5 17C9.5 22.5 19 22.5 19 16.5V3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'desktop-tower': P(4, ['pop'], pop(3, [12, 16.5], 0.2)),
  'server-rack': P(8, ['flicker'], flicker([4, 5], [12, 12])),
  motherboard: P(6, ['pop'], pop([1, 2], [9.5, 9.5], 0.12)),
  'processor-fan': P(3, ['swing'], swing(2, [12, 12], 45)),
  'memory-stick': P(5, ['lift'], lift(ALL, [12, 18.5], 1.2)),
  'graphics-card': P(5, ['swing'], swing(2, [9, 11.5], 40)),
  'usb-drive': P(4, ['lift'], lift(ALL, [11.88, 21.21], 1.2)),
  'usb-cable': P(7, ['lift'], lift(ALL, [12, 20.88], 1)),
  'hdmi-cable': P(4, ['lift'], lift(ALL, [12, 18.5], 1)),
  'ethernet-cable': P(5, ['lift'], lift(ALL, [11.75, 21.06], 1)),
}
