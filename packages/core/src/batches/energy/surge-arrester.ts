// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, pop, press, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'surge-arrester': 'energy',
  'lineman-bucket-truck': 'energy',
  'cable-drum-trailer': 'energy',
  'smart-meter': 'energy',
  'prepay-meter-key': 'energy',
  'dial-meter': 'energy',
  'water-tower': 'energy',
  'reservoir-dam': 'energy',
  'intake-tower': 'energy',
  'clarifier-tank': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'surge-arrester': (p) => [
    path('M12 2.5L12 5'),
    rect(9, 5, 6, 13, R(2, p, 3)),
    path('M6.5 8L17.5 8'),
    path('M6.5 11.5L17.5 11.5'),
    path('M6.5 15L17.5 15'),
    path('M12 18L12 21.5'),
    path('M8 21.5L16 21.5'),
  ],
  'lineman-bucket-truck': (p) => [
    rect(2.5, 13, 11, 4.5, R(1, p, 2.25)),
    path('M13.5 10.5L18 10.5L21.5 14L21.5 17.5L13.5 17.5Z'),
    round(6, 19.5, 2, p),
    round(17, 19.5, 2, p),
    pline(
      [
        [5, 13],
        [9, 9],
        [6, 5.5],
      ],
      [0, 1, 0],
      p,
    ),
    rect(3.5, 2.5, 5, 3, R(1, p, 1.5)),
  ],
  'cable-drum-trailer': (p) => [
    round(10, 10, 7.5, p),
    round(10, 10, 2.5, p),
    path('M10 17.5L21.5 17.5'),
    path('M20 17.5L20 21'),
    round(10, 19.5, 2, p),
  ],
  'smart-meter': (p) => [
    rect(5, 3, 14, 18, R(3, p, 7)),
    rect(8, 6, 8, 4.5, R(1, p, 2.25)),
    path('M8.5 15C10.5 12.5 13.5 12.5 15.5 15'),
    dot(12, 18),
  ],
  'prepay-meter-key': (p) => [
    rect(8, 2.5, 8, 8, R(2, p, 4)),
    dot(12, 6),
    rect(9.5, 10.5, 5, 11, R(1, p, 2.5)),
    path('M14.5 15L17 15'),
    path('M14.5 18.5L17 18.5'),
  ],
  'dial-meter': (p) => [
    rect(3, 4.5, 18, 15, R(3, p, 7.5)),
    round(8, 10, 2.5, p),
    round(16, 10, 2.5, p),
    path('M8 10L8 7.5'),
    path('M16 10L18.5 10'),
    path('M8 16L16 16'),
  ],
  'water-tower': () => [
    path('M5 8c0-3 3-5 7-5s7 2 7 5v1c0 3-3 5-7 5s-7-2-7-5z'),
    path('M5 8.5L19 8.5'),
    path('M7.92 13.16L6 21.5'),
    path('M16.08 13.16L18 21.5'),
    path('M12 14L12 21.5'),
    path('M7 17.5L17 17.5'),
  ],
  'reservoir-dam': (p) => [
    poly(
      [
        [13, 4],
        [17, 4],
        [21.5, 20],
        [13, 20],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M2.5 8C4.2 6.8 6 6.8 7.7 8S11.2 9.2 13 8'),
    path('M2.5 13C4.2 11.8 6 11.8 7.7 13S11.2 14.2 13 13'),
    path('M2.5 18C4.2 16.8 6 16.8 7.7 18S11.2 19.2 13 18'),
  ],
  'intake-tower': (p) => [
    rect(6.5, 8.5, 7, 11, R(1, p, 3.5)),
    path('M6.5 8.5L10 4L13.5 8.5Z'),
    rect(9, 11.5, 2.5, 3, R(0.5, p, 1.25)),
    path('M13.5 11.5L21.5 11.5'),
    path('M18.5 11.5L18.5 16.5'),
    path('M2.5 19.5C4.1 18.3 5.7 18.3 7.3 19.5S10.4 20.7 12 19.5S15.2 18.3 16.8 19.5S19.9 20.7 21.5 19.5'),
  ],
  'clarifier-tank': (p) => [
    path('M3 8L3 14L9 19.5L15 19.5L21 14L21 8'),
    path('M3 10.5C4.5 9.5 6 9.5 7.5 10.5S10.5 11.5 12 10.5S15 9.5 16.5 10.5S19.5 11.5 21 10.5'),
    path('M12 3.5L12 16'),
    path('M9 3.5L15 3.5'),
    pline(
      [
        [7.5, 14.5],
        [12, 16],
        [16.5, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'surge-arrester': P(7, ['spark'], pop([2, 3, 4], [12, 11.5], 0.12)),
  'lineman-bucket-truck': P(6, ['raise'], lift([4, 5], [6.07, 13], 1)),
  'cable-drum-trailer': P(5, ['roll'], swing(1, [10, 10], 30)),
  'smart-meter': P(4, ['send'], pop([2, 3], [12, 17.8], 0.15)),
  'prepay-meter-key': P(5, ['insert'], press(ALL, [12.5, 21.5], 1)),
  'dial-meter': P(6, ['turn'], swing(3, [8, 10], 60), swing(4, [16, 10], -60)),
  'water-tower': P(6, ['fill'], lift([0, 1], [12, 8.5], 1)),
  'reservoir-dam': P(4, ['flow'], flicker([1, 2, 3], [7.75, 13])),
  'intake-tower': P(6, ['flow'], on(5, [12, 19.5], wave(1, { n: 2, x: 0.6 }), pulse(1, { t: 0.2, w: 0.6, y: 0.6 }))),
  'clarifier-tank': P(5, ['stir'], swing([2, 3, 4], [12, 3.5], 8)),
}
