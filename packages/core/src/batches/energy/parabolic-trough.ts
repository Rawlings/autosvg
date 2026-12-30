// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, on, P, type PoseSpec, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'parabolic-trough': 'energy',
  'offshore-wind-turbine': 'energy',
  'vertical-axis-turbine': 'energy',
  'wind-nacelle': 'energy',
  'turbine-blade': 'energy',
  'turbine-hub': 'energy',
  'hydro-dam': 'energy',
  'water-wheel': 'energy',
  'francis-runner': 'energy',
  'pelton-wheel': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'parabolic-trough': (p) => [
    path('M3 5.5C3 12 7 16 12 16S21 12 21 5.5'),
    round(12, 7, 2.5, p),
    path('M10.2 8.8L5.44 12.97M13.8 8.8L18.56 12.97'),
    path('M12 16L12 20'),
    path('M7.5 20L16.5 20'),
  ],
  'offshore-wind-turbine': (p) => [
    round(12, 9.5, 1.5, p),
    path('M12 8L12 3M13.3 10.25L17.6 12.75M10.7 10.25L6.4 12.75'),
    path('M12 11L12 19.5'),
    path(
      'M2.5 19.5C4.1 21.3 5.7 21.3 7.25 19.5C8.85 21.3 10.45 21.3 12 19.5C13.6 21.3 15.2 21.3 16.75 19.5C18.35 21.3 19.95 21.3 21.5 19.5',
    ),
  ],
  'vertical-axis-turbine': (p) => [
    rect(3.5, 3.5, 3, 11, R(1.5, p, 1.5)),
    rect(17.5, 3.5, 3, 11, R(1.5, p, 1.5)),
    path('M6.5 9h3M14.5 9h3'),
    round(12, 9, 2.5, p),
    path('M12 11.5L12 21'),
    path('M8 21L16 21'),
  ],
  'wind-nacelle': (p) => [
    poly(
      [
        [8, 9],
        [21, 9],
        [21, 15],
        [8, 15],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M8.59 9.59C5 9 3 10.5 3 12S5 15 8.59 14.41'),
    path('M5.5 9.42C4 7 4 4 5.5 2.5C6.8 4.3 7.1 6.5 6.45 9.14'),
    path('M5.5 14.58C4 17 4 20 5.5 21.5C6.8 19.7 7.1 17.5 6.45 14.86'),
    poly(
      [
        [13, 15],
        [16, 15],
        [17, 21],
        [12, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'turbine-blade': () => [
    path('M5.5 16C5 12.5 6.5 11 9 10.5c4.5-.9 8-4 11.5-7.5C18 9 13.5 14 8.5 18.5z'),
    path('M5.5 16L3 18.5 6 21.5l2.5-3'),
  ],
  'turbine-hub': (p) => [
    round(12, 13.5, 4.5, p),
    rect(10.5, 4, 3.5, 5, R(1, p, 1.75)),
    poly(
      [
        [20.98, 16.95],
        [19.23, 19.98],
        [14.9, 17.48],
        [16.65, 14.45],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [4.52, 19.55],
        [2.77, 16.52],
        [7.1, 14.02],
        [8.85, 17.05],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(12, 13.5, 1, p),
  ],
  'hydro-dam': (p) => [
    poly(
      [
        [9, 4.5],
        [13, 4.5],
        [19, 20.5],
        [9, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M2.5 8c1.1 1 2.2 1 3.3 0s2.1-1 3.2 0'),
    path('M2.5 13c1.1 1 2.2 1 3.3 0s2.1-1 3.2 0'),
    path('M2.5 18c1.1 1 2.2 1 3.3 0s2.1-1 3.2 0'),
    path('M17 20.5c1.5-1.5 3-1.5 4.5 0'),
  ],
  'water-wheel': (p) => [
    round(12, 11, 6.5, p),
    path('M12 4.5v13M5.5 11h13M7.4 6.4l9.2 9.2M16.6 6.4l-9.2 9.2'),
    path('M12 4.5v-2M18.5 11h2M5.5 11h-2M16.6 6.4L18 5M7.4 6.4L6 5'),
    path('M2.5 20c1.6 1.5 3.2 1.5 4.75 0c1.6 1.5 3.2 1.5 4.75 0c1.6 1.5 3.2 1.5 4.75 0c1.6 1.5 3.2 1.5 4.75 0'),
  ],
  'francis-runner': (p) => [
    rect(10, 2.5, 4, 3.5, R(1, p, 1.75)),
    rect(6.5, 6, 11, 2.5, R(1, p, 1.25)),
    rect(2.5, 18.5, 19, 3, R(1.5, p, 1.5)),
    path('M8.5 8.5c.5 4.5-1 8-3.5 10'),
    path('M12.5 8.5c1 4.5-.5 8-3.5 10'),
    path('M16.5 8.5c2 4 1 8-2.5 10'),
  ],
  'pelton-wheel': (p) => [
    round(13, 11, 4.5, p),
    path(
      'M13 6.5L13 3C16.8 2.7 17.2 6 15.25 7.1M16.9 8.75L19.93 7C22.09 10.14 19.43 12.14 17.5 11M16.9 13.25L19.93 15C18.29 18.44 15.23 17.14 15.25 14.9M13 15.5L13 19C9.2 19.3 8.8 16 10.75 14.9M9.1 13.25L6.07 15C3.91 11.86 6.57 9.86 8.5 11M9.1 8.75L6.07 7C7.71 3.56 10.77 4.86 10.75 7.1',
    ),
    round(13, 11, 1, p),
    path('M3.5 21L8.5 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'parabolic-trough': P(5, ['flicker'], flicker(1, [12, 7])),
  'offshore-wind-turbine': P(
    4,
    ['turn'],
    on([0, 1], [12, 9.5], pulse(1, { t: 0, w: 0.8, r: 60 })),
    on(3, [12, 20.18], wave(1, { n: 2, x: 0.6 })),
  ),
  'vertical-axis-turbine': P(
    6,
    ['pop'],
    on(0, [5, 9], pulse(1, { t: 0, w: 0.6, x: 1 }), pulse(1, { t: 0.4, w: 0.6, x: -0.8 })),
    on(1, [19, 9], pulse(1, { t: 0.2, w: 0.6, x: -1 }), pulse(1, { t: 0.5, w: 0.5, x: 0.8 })),
  ),
  'wind-nacelle': P(
    5,
    ['turn'],
    on([2, 3], [5.5, 12], wave(1, { n: 2, h: 0.4 })),
    on(0, [14.5, 12], wave(1, { n: 1, x: 0.3 })),
  ),
  'turbine-blade': P(2, ['swing'], swing(ALL, [6, 18], 8)),
  'turbine-hub': P(
    5,
    ['turn'],
    on(ALL, [12, 13.5], pulse(1, { t: 0, w: 0.2, r: -12 }), pulse(1, { t: 0.2, w: 0.8, r: 45 })),
  ),
  'hydro-dam': P(
    5,
    ['flow'],
    on(1, [5.75, 8], pulse(1, { t: 0, w: 0.6, x: 0.8 }), pulse(1, { t: 0.4, w: 0.6, x: -0.5 })),
    on(2, [5.75, 13], pulse(1, { t: 0.15, w: 0.6, x: 0.8 }), pulse(1, { t: 0.5, w: 0.5, x: -0.5 })),
    on(3, [5.75, 18], pulse(1, { t: 0.3, w: 0.6, x: 0.8 })),
  ),
  'water-wheel': P(
    4,
    ['turn'],
    on([0, 1, 2], [12, 11], pulse(1, { t: 0, w: 0.8, r: 45 })),
    on(3, [12, 20.56], wave(1, { n: 2, x: 0.6 })),
  ),
  'francis-runner': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'pelton-wheel': P(
    4,
    ['turn'],
    on([0, 1, 2], [13, 11], pulse(1, { t: 0, w: 0.8, r: 60 })),
    on(3, [6, 20.25], wave(1, { n: 2, x: 0.6 })),
  ),
}
