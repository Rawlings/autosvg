// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, stagger, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'antenna-module': 'computing',
  'gps-module': 'computing',
  'single-board-computer': 'computing',
  'fpga-chip': 'computing',
  'qfp-chip': 'computing',
  'bga-chip': 'computing',
  'wafer-disc': 'computing',
  'through-hole-component': 'computing',
  'ground-symbol': 'computing',
  'fuse-holder': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'antenna-module': (p) => [
    rect(5, 2.5, 14, 19, R(2, p, 7)),
    pline(
      [
        [7.5, 8],
        [7.5, 5],
        [10.5, 5],
        [10.5, 8],
        [13.5, 8],
        [13.5, 5],
        [16.5, 5],
        [16.5, 8],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M5 10.5L19 10.5'),
    rect(8.5, 13, 7, 6, R(1, p, 3)),
    path('M5 14H3M5 18H3M19 14h2M19 18h2'),
  ],
  'gps-module': (p) => [
    rect(4, 3, 16, 15, R(2.5, p, 7.5)),
    path('M12 15C9.8 13 8.5 11.2 8.5 9.5A3.5 3.5 0 0 1 15.5 9.5C15.5 11.2 14.2 13 12 15Z'),
    dot(12, 9.5),
    path('M8 18v3M12 18v3M16 18v3'),
  ],
  'single-board-computer': (p) => [
    path(
      'M18.5 7V5.5Q18.5 3.5 16.5 3.5H4.5Q2.5 3.5 2.5 5.5V18.5Q2.5 20.5 4.5 20.5H16.5Q18.5 20.5 18.5 18.5V17M18.5 11V13',
    ),
    rect(16, 7, 5.5, 4, R(0.75, p, 2)),
    rect(16, 13, 5.5, 4, R(0.75, p, 2)),
    path('M8.5 6V8M11 6V8M13.5 6V8'),
    rect(7, 11.5, 5.5, 5.5, R(1, p, 2.75)),
    path('M5 6.75v.01M5 17.5v.01'),
  ],
  'fpga-chip': (p) => [
    rect(6, 6, 12, 12, R(2, p, 6)),
    path('M10 8.5L10 15.5M14 8.5L14 15.5M8.5 10L15.5 10M8.5 14L15.5 14'),
    path(
      'M9.5 3L9.5 6M14.5 3L14.5 6M9.5 18L9.5 21M14.5 18L14.5 21M3 9.5L6 9.5M3 14.5L6 14.5M18 9.5L21 9.5M18 14.5L21 14.5',
    ),
  ],
  'qfp-chip': (p) => [
    rect(6, 6, 12, 12, R(1.5, p, 6)),
    dot(9.5, 9.5),
    path('M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3'),
  ],
  'bga-chip': (p) => [
    poly(
      [
        [6, 6],
        [18, 6],
        [21.5, 11],
        [2.5, 11],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [2.5, 11],
        [2.5, 14.5],
        [21.5, 14.5],
        [21.5, 11],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(5.5, 16.5, 2, p),
    round(12, 16.5, 2, p),
    round(18.5, 16.5, 2, p),
  ],
  'wafer-disc': () => [
    path(
      'M16.24 20.5H7.76C4.54 18.89 2.5 15.6 2.5 12C2.5 6.75 6.75 2.5 12 2.5S21.5 6.75 21.5 12C21.5 15.6 19.46 18.89 16.24 20.5Z',
    ),
    path(
      'M8.75 5.5L15.25 5.5L15.25 8.75L18.5 8.75L18.5 15.25L15.25 15.25L15.25 18.5L8.75 18.5L8.75 15.25L5.5 15.25L5.5 8.75L8.75 8.75Z',
    ),
    path('M12 5.5V18.5M5.5 12H18.5M8.75 8.75H15.25V15.25H8.75Z'),
  ],
  'through-hole-component': (p) => [
    rect(7, 2.5, 10, 10.5, R(2.5, p, 5)),
    path('M7 10L17 10'),
    path('M14 2.5L14 10'),
    pline(
      [
        [10, 13],
        [10, 18.5],
        [7, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [14, 13],
        [14, 18.5],
        [17, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M3 16.5L21 16.5'),
  ],
  'ground-symbol': () => [path('M12 3L12 11'), path('M4 11L20 11'), path('M7 15.5L17 15.5'), path('M10 20L14 20')],
  'fuse-holder': (p) => [
    rect(2.5, 3.5, 4.5, 8, R(1, p, 2.25)),
    rect(17, 3.5, 4.5, 8, R(1, p, 2.25)),
    path('M7 4.5L17 4.5M7 10.5L17 10.5'),
    path('M7 7.5L9.5 7.5L11 6L13 9L14.5 7.5L17 7.5'),
    path(
      'M2.79 11.21C2.5 14 3.5 15 4.75 15S7 14 6.71 11.21M4.75 15L4.75 18M17 11.5C17 14 18 15 19.25 15S21.5 14 21.21 11.21M19.25 15L19.25 18',
    ),
    rect(2.5, 18, 19, 2.5, R(1, p, 1.25)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'antenna-module': P(
    5,
    ['pulse'],
    on(1, [12, 6.5], pulse(1, { t: 0, w: 0.6, y: -1 })),
    on(3, [12, 16], pulse(1, { t: 0.4, w: 0.6, s: 0.1 })),
  ),
  'gps-module': P(4, ['locate'], lift([1, 2], [12, 10.5], 1)),
  'single-board-computer': P(6, ['boot'], pop(4, [9.75, 14.25], 0.12)),
  'fpga-chip': P(3, ['reconfigure'], pop(1, [12, 12], 0.12)),
  'qfp-chip': P(3, ['pulse'], pop(ALL, [12, 12], 0.08)),
  'bga-chip': P(5, ['seat'], press(ALL, [12, 12.25], 1)),
  'wafer-disc': P(
    3,
    ['inspect'],
    on(ALL, [12, 11.5], wave(1, { n: 2, r: 8 })),
    on([1, 2], [12, 12], pulse(1, { t: 0.4, w: 0.6, x: 0.8 })),
  ),
  'through-hole-component': P(6, ['insert'], press([0, 1, 2, 3, 4], [12, 12], 1.2)),
  'ground-symbol': P(4, ['drain'], ...stagger([1, 2, 3], { x: 0, y: 1 })),
  'fuse-holder': P(6, ['snap'], press([0, 1, 2, 3], [12, 7.5], 1)),
}
