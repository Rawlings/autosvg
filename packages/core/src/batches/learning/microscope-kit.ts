// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, pulse, rattle, stagger, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'microscope-kit': 'learning',
  'solar-system-model': 'learning',
  'telescope-kid': 'learning',
  'ant-viewer': 'learning',
  'butterfly-jar': 'learning',
  'weather-station-kit': 'learning',
  'circuit-kit': 'learning',
  'water-rocket': 'learning',
  'bottle-tornado': 'learning',
  'egg-drop-capsule': 'learning',
}

export const recipes: Record<string, Recipe> = {
  'microscope-kit': (p) => [
    path('M8 3L12 4.5L9 12L5 10.5Z'),
    path('M11.34 6.14C14.5 7 15.5 12 12.5 15'),
    path('M5.5 15L12.73 15'),
    path('M9 15L9 21'),
    path('M3 21L15 21'),
    rect(16.5, 13, 5, 8, R(1, p, 2.5)),
    path('M16.5 16L21.5 16'),
  ],
  'solar-system-model': (p) => [
    round(12, 9, 3, p),
    path('M2.5 9A9.5 5.5 0 1 0 21.5 9A9.5 5.5 0 1 0 2.5 9Z'),
    round(19, 12.5, 1.5, p),
    dot(4.5, 6),
    path('M12 14.5L12 21'),
    path('M7 21L17 21'),
  ],
  'telescope-kid': (p) => [
    poly(
      [
        [3, 12],
        [16, 5],
        [18.5, 9.5],
        [5.5, 16.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M11 13L7 21.5'),
    path('M11 13L15 21.5'),
    path('M11 13L11 21'),
    path(
      'M19.5 2.5C19.8 4.2 20.3 4.7 21.5 5C20.3 5.3 19.8 5.8 19.5 7.5C19.2 5.8 18.7 5.3 17.5 5C18.7 4.7 19.2 4.2 19.5 2.5Z',
    ),
  ],
  'ant-viewer': (p) => [
    round(10.5, 10.5, 8, p),
    path('M16.2 16.2L21 21'),
    round(10.5, 6.5, 1.5, p),
    path('M10.5 8L10.5 12'),
    path('M10.5 12C11.7 12 12.3 13.2 12.3 14.3S11.5 16.5 10.5 16.5S8.7 15.5 8.7 14.3S9.3 12 10.5 12Z'),
    path('M10.5 9.8L7.8 8.8L6.5 7M10.5 10.2L6 10.2M10.5 11L8 12.5L7 14.8'),
    path('M10.5 9.8L13.2 8.8L14.5 7M10.5 10.2L15 10.2M10.5 11L13 12.5L14 14.8'),
  ],
  'butterfly-jar': (p) => [
    rect(7, 2.5, 10, 3, R(1, p, 1.5)),
    path('M8 5.5C8 8 5 8 5 11L5 19A2.5 2.5 0 0 0 7.5 21.5L16.5 21.5A2.5 2.5 0 0 0 19 19L19 11C19 8 16 8 16 5.5'),
    path('M12 11.5L12 17.28'),
    path('M12 13.5C11 11 7.5 10 7.5 12.5C7.5 14 9 14.5 10.5 14.5C9 15 8.5 17.5 10 18S12 16.5 12 15.5'),
    path('M12 13.5C13 11 16.5 10 16.5 12.5C16.5 14 15 14.5 13.5 14.5C15 15 15.5 17.5 14 18S12 16.5 12 15.5'),
  ],
  'weather-station-kit': (p) => [
    path('M8 20.5L8 6.5'),
    path('M2.5 6.5A2 2 0 0 1 6.5 6.5ZM9.5 6.5A2 2 0 0 1 13.5 6.5Z'),
    path('M6 6.5L9.5 6.5'),
    path('M8 11.5L13 11.5'),
    poly(
      [
        [2.8, 9.3],
        [5, 11.5],
        [2.8, 13.7],
      ],
      [0.3, 0.3, 0.3],
      p,
    ),
    path('M4.88 11.5L8 11.5'),
    path('M16.5 15.8L16.5 5A1.75 1.75 0 0 1 20 5L20 15.8A3 3 0 1 1 16.5 15.8Z'),
    path('M4 20.5L12 20.5'),
  ],
  'circuit-kit': (p) => [
    rect(3, 12.5, 6, 9, R(1, p, 3)),
    rect(4.5, 10.5, 3, 2, R(0.5, p, 1)),
    path('M17 3A4 4 0 0 1 19 10.5L19 12.5L15 12.5L15 10.5A4 4 0 0 1 17 3Z'),
    path('M4.5 17L7.5 17M6 15.5L6 18.5'),
    pline(
      [
        [6, 10.5],
        [6, 6.8],
        [13, 6.8],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [9, 18.5],
        [17, 18.5],
        [17, 12.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'water-rocket': () => [
    path('M9 8L12 2.5L15 8L15 15C15 16.5 13.5 16.8 13.5 18L10.5 18C10.5 16.8 9 16.5 9 15Z'),
    path('M9 8L15 8'),
    path('M9 11L5.5 15.5L5.5 18L9.34 16.11'),
    path('M15 11L18.5 15.5L18.5 18L14.66 16.11'),
    dot(12, 20.5),
    path('M9.5 19.5L8 21.5'),
    path('M14.5 19.5L16 21.5'),
  ],
  'bottle-tornado': (p) => [
    rect(9, 2.5, 6, 2.5, R(0.5, p, 1.25)),
    path(
      'M10 5L10 6.5C10 7.5 5 8 5 11L5 19A2.5 2.5 0 0 0 7.5 21.5L16.5 21.5A2.5 2.5 0 0 0 19 19L19 11C19 8 14 7.5 14 6.5L14 5',
    ),
    path('M8 11.5C10 12.7 14 12.7 16 11.5'),
    path('M9 14.5C11 15.7 14 15.5 15.5 14.3'),
    path('M10.5 17C11.5 17.8 13 17.8 14 17'),
    path('M11.5 19.2C12 19.6 12.7 19.6 13.2 19.2'),
  ],
  'egg-drop-capsule': () => [
    path('M3 9A9 6.5 0 0 1 21 9C19 7.5 17 7.5 15 9C13 7.5 11 7.5 9 9C7 7.5 5 7.5 3 9Z'),
    path('M3 9L9.03 15.25'),
    path('M21 9L14.97 15.25'),
    path('M12 13C14.2 13 15.7 16 15.7 18A3.7 3.3 0 0 1 8.3 18C8.3 16 9.8 13 12 13Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'microscope-kit': P(
    7,
    ['focus'],
    on(0, [8, 7], pulse(1, { t: 0, w: 0.6, y: 1 }), pulse(1, { t: 0.6, w: 0.4, y: -0.4 })),
  ),
  'solar-system-model': P(
    6,
    ['orbit'],
    on(2, [19, 12.5], pulse(1, { t: 0, w: 0.6, x: -1.5, y: 0.8 }), pulse(1, { t: 0.6, w: 0.4, x: 0.5 })),
  ),
  'telescope-kid': P(5, ['twinkle'], pop(4, [19.5, 5], 0.25)),
  'ant-viewer': P(7, ['crawl'], rattle([2, 3, 4, 5, 6], [10.5, 10], 0.9)),
  'butterfly-jar': P(
    5,
    ['flutter'],
    on(3, [12, 14.5], pulse(1, { t: 0, w: 0.5, h: -0.25 }), pulse(1, { t: 0.5, w: 0.5, h: -0.25 })),
    on(4, [12, 14.5], pulse(1, { t: 0, w: 0.5, h: -0.25 }), pulse(1, { t: 0.5, w: 0.5, h: -0.25 })),
  ),
  'weather-station-kit': P(
    8,
    ['spin'],
    on([1, 2], [8, 6.5], wave(1, { n: 2, h: 0.3 })),
    on([3, 4, 5], [8, 11.5], pulse(1, { t: 0.2, w: 0.8, r: 6 })),
  ),
  'circuit-kit': P(6, ['shine'], pop(2, [17, 9], 0.12)),
  'water-rocket': P(7, ['launch'], lift(ALL, [12, 21.5], 1.2)),
  'bottle-tornado': P(6, ['swirl'], ...stagger([2, 3, 4, 5], { x: 1.2, y: 0 })),
  'egg-drop-capsule': P(4, ['drift'], swing(ALL, [12, 2.5], 6)),
}
