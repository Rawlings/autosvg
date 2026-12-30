// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, lift, on, P, type PoseSpec, pulse, stagger, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'network-hub': 'connectivity',
  'repeater-tower': 'connectivity',
  'ethernet-coil': 'connectivity',
  'crimper-pliers': 'connectivity',
  'cable-tester': 'connectivity',
  'tone-generator-probe': 'connectivity',
  'fiber-spool': 'connectivity',
  'rack-cabinet': 'connectivity',
  'blade-server': 'connectivity',
  'server-cluster': 'connectivity',
}

export const recipes: Record<string, Recipe> = {
  'network-hub': (p) => [
    rect(3, 3, 18, 7.5, R(2, p, 3.75)),
    dot(7, 7),
    dot(10.5, 7),
    path('M7 10.5L7 11.5A3 3 0 0 1 4 14.5L4 17M12 10.5L12 17M17 10.5L17 11.5A3 3 0 0 0 20 14.5L20 17'),
    rect(2.5, 17, 4, 4, R(0.75, p, 2)),
    rect(10, 17, 4, 4, R(0.75, p, 2)),
    rect(17.5, 17, 4, 4, R(0.75, p, 2)),
  ],
  'repeater-tower': (p) => [
    pline(
      [
        [7.5, 21.5],
        [12, 10],
        [16.5, 21.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M9.4 16.5L14.6 16.5'),
    dot(12, 7.5),
    path('M9 10.5A4 4 0 0 1 9 4.5M15 10.5A4 4 0 0 0 15 4.5'),
    path('M6 13A7.5 7.5 0 0 1 6 2.5'),
    path('M18 13A7.5 7.5 0 0 0 18 2.5'),
  ],
  'ethernet-coil': (p) => [
    round(8.5, 15.5, 5.5, p),
    round(12, 15.5, 5.5, p),
    path('M17.5 15.5L17.5 8.5'),
    rect(14.5, 2.5, 6, 6, R(1, p, 3)),
    path('M14.5 5.5L20.5 5.5'),
  ],
  'crimper-pliers': (p) => [
    pline(
      [
        [10, 3],
        [7, 3],
        [7, 9.5],
        [17, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [14, 3],
        [17, 3],
        [17, 9.5],
        [7, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(10.5, 5, 3.5, 3.5, R(0.75, p, 1.75)),
    round(12, 15.5, 1.5, p),
  ],
  'cable-tester': (p) => [
    rect(3, 3, 9, 14.5, R(2, p, 4.5)),
    rect(15.5, 7, 5.5, 10.5, R(1.5, p, 2.75)),
    path('M7.5 17.5L7.5 18.5A3 3 0 0 0 10.5 21.5L15.2 21.5A3 3 0 0 0 18.2 18.5L18.2 17.5'),
    rect(5.5, 5.5, 4, 3, R(0.5, p, 1.5)),
    dot(6, 12),
    dot(9.5, 12),
    dot(18.5, 10.5),
  ],
  'tone-generator-probe': (p) => [
    poly(
      [
        [2.5, 18],
        [6, 21.5],
        [14.5, 13],
        [11, 9.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M12.75 11.25L16 8'),
    dot(7.5, 16.5),
    path('M16 5.5A2.5 2.5 0 0 1 18.5 8'),
    path('M16 3A5 5 0 0 1 21 8'),
  ],
  'fiber-spool': (p) => [
    rect(4, 2.5, 13, 3.5, R(1, p, 1.75)),
    rect(4, 18, 13, 3.5, R(1, p, 1.75)),
    path('M6.5 6L6.5 18M14.5 6L14.5 18'),
    path('M6.5 11L14.5 9M6.5 15.5L14.5 13.5'),
    path('M14.5 13.5C19.5 13.5 17 18.5 20 19'),
  ],
  'rack-cabinet': (p) => [
    rect(5, 2.5, 14, 17, R(2, p, 7)),
    rect(8, 5, 8, 3, R(0.5, p, 1.5)),
    rect(8, 10.5, 8, 3, R(0.5, p, 1.5)),
    path('M8 16.5L16 16.5'),
    path('M7.5 19.5L7.5 21.5M16.5 19.5L16.5 21.5'),
  ],
  'blade-server': (p) => [
    rect(2.5, 4, 19, 16, R(2, p, 8)),
    path('M7.25 4L7.25 20'),
    path('M12 4L12 20'),
    path('M16.75 4L16.75 20'),
    dot(5, 7.5),
    dot(9.5, 7.5),
    dot(14.5, 7.5),
    dot(19, 7.5),
  ],
  'server-cluster': (p) => [
    rect(2.5, 7, 4.5, 12, R(1, p, 2.25)),
    rect(10, 3.5, 4.5, 17, R(1, p, 2.25)),
    rect(16.5, 7, 4.5, 12, R(1, p, 2.25)),
    dot(5, 16),
    dot(12, 17),
    dot(19, 16),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'network-hub': P(7, ['transmit'], flicker([1, 2], [8.75, 7])),
  'repeater-tower': P(6, ['relay'], flicker([3, 4, 5], [12, 7.75])),
  'ethernet-coil': P(
    5,
    ['unwind'],
    on([0, 1], [10.25, 15.5], wave(1, { n: 1, r: 15 })),
    swing([2, 3, 4], [17.5, 15.5], 5),
  ),
  'crimper-pliers': P(4, ['crimp'], swing(0, [12, 15.25], -5), swing(1, [12, 15.25], 5)),
  'cable-tester': P(7, ['test'], flicker([4, 5, 6], [12.25, 11.25])),
  'tone-generator-probe': P(
    5,
    ['probe'],
    flicker([3, 4], [18.5, 5.5]),
    on([0, 1, 2], [3.12, 20.88], pulse(1, { t: 0, w: 0.6, x: 0.8, y: -0.8 })),
  ),
  'fiber-spool': P(
    5,
    ['unwind'],
    on([0, 1, 2, 3], [10.5, 12], pulse(1, { t: 0, w: 0.6, x: -0.8 })),
    on(4, [14.5, 13.5], wave(1, { n: 2, r: 6 })),
  ),
  'rack-cabinet': P(5, ['serve'], ...stagger([1, 2, 3], { x: 1, y: 0 })),
  'blade-server': P(8, ['insert'], lift([2, 5], [10.5, 12], 1)),
  'server-cluster': P(6, ['serve'], ...stagger([0, 1, 2], { x: 0, y: -1 })),
}
