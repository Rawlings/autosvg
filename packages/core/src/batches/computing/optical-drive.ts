// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pop, press, pulse, stagger, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'optical-drive': 'computing',
  'floppy-disk': 'computing',
  'tape-cartridge': 'computing',
  'nas-enclosure': 'computing',
  'cooling-fan': 'computing',
  'water-cooling-block': 'computing',
  'computer-case': 'computing',
  'laptop-charger': 'computing',
  'wireless-charger': 'computing',
  'kvm-switch': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'optical-drive': (p) => [
    rect(2.5, 12.5, 19, 7, R(2, p, 3.5)),
    path('M4.5 12.5A7.5 7.5 0 0 1 19.5 12.5'),
    path('M9.5 12.5A2.5 2.5 0 0 1 14.5 12.5'),
    path('M6 16L13 16'),
    dot(17.5, 16),
  ],
  'floppy-disk': (p) => [
    poly(
      [
        [3, 3],
        [17, 3],
        [21, 7],
        [21, 21],
        [3, 21],
      ],
      [2, 2, 2, 2, 2],
      p,
    ),
    pline(
      [
        [8, 3],
        [8, 8],
        [15.5, 8],
        [15.5, 3],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [7, 21],
        [7, 13],
        [17, 13],
        [17, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'tape-cartridge': (p) => [
    poly(
      [
        [4, 3],
        [16.5, 3],
        [20, 6.5],
        [20, 21],
        [4, 21],
      ],
      [2, 2, 2, 2, 2],
      p,
    ),
    round(11, 11, 5, p),
    round(11, 11, 1.5, p),
    path('M11 16L20 16'),
    path('M7.5 18.5L12 18.5'),
  ],
  'nas-enclosure': (p) => [
    rect(3.5, 4, 17, 15.5, R(2.5, p, 7.75)),
    path('M8 7.5L8 13'),
    path('M12 7.5L12 13'),
    path('M16 7.5L16 13'),
    dot(8, 16.5),
    path('M7 19.5L7 21M17 19.5L17 21'),
  ],
  'cooling-fan': (p) => [
    rect(3, 3, 18, 18, R(3, p, 9)),
    round(12, 12, 2, p),
    path(
      'M12 10C12 7 13.5 5.5 15.5 5.5M14 12C17 12 18.5 13.5 18.5 15.5M12 14C12 17 10.5 18.5 8.5 18.5M10 12C7 12 5.5 10.5 5.5 8.5',
    ),
  ],
  'water-cooling-block': (p) => [
    rect(4.5, 10, 15, 11, R(2.5, p, 5.5)),
    path('M8.5 10L8.5 7.5A3.5 3.5 0 0 0 5 4L3 4'),
    path('M15.5 10L15.5 7.5A3.5 3.5 0 0 1 19 4L21 4'),
    path('M12 12.8C13.5 14.6 14.3 15.6 14.3 16.6A2.3 2.3 0 0 1 9.7 16.6C9.7 15.6 10.5 14.6 12 12.8Z'),
  ],
  'computer-case': (p) => [
    rect(6, 2.5, 12, 19, R(2, p, 6)),
    path('M9 6L15 6'),
    path('M9 9L15 9'),
    round(12, 14, 1.5, p),
    path('M9.5 18.5L14.5 18.5'),
  ],
  'laptop-charger': (p) => [
    rect(3.5, 8.5, 11.5, 7.5, R(1.5, p, 3.75)),
    path('M8.8 10.3L7.3 12.3L9.8 12.3L8.3 14.3'),
    path('M15 12L16.5 12A2 2 0 0 0 18.5 10L18.5 7.5'),
    rect(16.5, 4, 4, 3.5, R(0.75, p, 1.75)),
    path('M9 16L9 17.5A2.5 2.5 0 0 0 11.5 20L17 20'),
    path('M16 20L19.5 20'),
  ],
  'wireless-charger': (p) => [
    rect(7.5, 2.5, 9, 11.5, R(2, p, 4.5)),
    path('M12.8 5.5L10.8 8.5L13.6 8.5L11.6 11.5'),
    path('M8 17q4-2 8 0'),
    rect(3, 19.5, 18, 2, R(1, p, 1)),
  ],
  'kvm-switch': (p) => [
    rect(2.5, 3, 8, 6, R(1.5, p, 3)),
    rect(13.5, 3, 8, 6, R(1.5, p, 3)),
    path('M6.5 9L6.5 13.5M17.5 9L17.5 13.5'),
    rect(3, 13.5, 18, 7, R(2, p, 3.5)),
    path('M7 17L10 17'),
    dot(16.5, 17),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'optical-drive': P(5, ['eject'], lift([1, 2], [12, 8.75], 1.2)),
  'floppy-disk': P(3, ['save'], press(1, [11.75, 5.5], 1), on(2, [12, 17], pulse(1, { t: 0.4, w: 0.6, y: -1 }))),
  'tape-cartridge': P(5, ['rewind'], on(2, [11, 11], wave(1, { n: 2, x: 1 })), pop(1, [11, 11], 0.12)),
  'nas-enclosure': P(6, ['serve'], ...stagger([1, 2, 3], { x: 0, y: 1 })),
  'cooling-fan': P(3, ['spin'], on(2, [12, 12], wave(1, { n: 2, r: 30 })), pop(1, [12, 12], 0.2)),
  'water-cooling-block': P(
    4,
    ['flow'],
    pop(3, [12, 18.9], 0.12),
    on([1, 2], [12, 7], pulse(1, { t: 0.3, w: 0.7, y: -1 })),
  ),
  'computer-case': P(5, ['boot'], pop(3, [12, 14], 0.25)),
  'laptop-charger': P(
    6,
    ['charge'],
    on(1, [8.55, 12.3], pulse(1, { t: 0, w: 0.6, s: 0.15 })),
    press(3, [18.5, 5.75], 0.8),
  ),
  'wireless-charger': P(
    4,
    ['charge'],
    lift([0, 1], [12, 8.25], 0.8),
    on(2, [12, 16.5], pulse(1, { t: 0.4, w: 0.6, y: -1 })),
  ),
  'kvm-switch': P(6, ['switch'], on(4, [8.5, 17], pulse(1, { t: 0, w: 0.6, x: 4 })), pop(5, [16.5, 17], 0.3)),
}
