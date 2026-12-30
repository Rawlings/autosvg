// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, press, pulse, rattle, wave } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tidal-turbine': 'energy',
  'wave-buoy': 'energy',
  'geothermal-plant': 'energy',
  'steam-turbine': 'energy',
  'biogas-digester': 'energy',
  'biomass-pellet': 'energy',
  'wood-chip-pile': 'energy',
  'hydrogen-tank': 'energy',
  electrolyzer: 'energy',
  'fuel-cell': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'tidal-turbine': (p) => [
    path('M2.5 4C4.1 5.8 5.7 5.8 7.25 4C8.85 5.8 10.45 5.8 12 4C13.6 5.8 15.2 5.8 16.75 4C18.35 5.8 19.95 5.8 21.5 4'),
    round(12, 12.5, 1.5, p),
    path('M12 11L12 7.5M13.3 13.25L17 15.4M10.7 13.25L7 15.4'),
    path('M12 14L12 20.5'),
    path('M7 20.5L17 20.5'),
  ],
  'wave-buoy': (p) => [
    path('M7.14 14.13C7 10.5 9 8.5 12 8.5S17 10.5 16.86 14.13'),
    path('M12 8.5L12 5'),
    round(12, 4, 1, p),
    path('M2.5 14c1.6 1.8 3.2 1.8 4.75 0c1.6 1.8 3.2 1.8 4.75 0c1.6 1.8 3.2 1.8 4.75 0c1.6 1.8 3.2 1.8 4.75 0'),
    path('M12 15.5L12 19'),
    rect(9.5, 19, 5, 2.5, R(1, p, 1.25)),
  ],
  'geothermal-plant': (p) => [
    path('M2.5 12.5L21.5 12.5'),
    poly(
      [
        [5, 12.5],
        [6.5, 6],
        [10.5, 6],
        [12, 12.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [15, 12.5],
        [15, 8],
        [19, 8],
        [19, 12.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8.5 3.5c0-1 1-1.5 2-1'),
    pline(
      [
        [8, 12.5],
        [8, 17],
        [16, 17],
        [16, 12.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M5 20.5c1.2-1.3 2.3-1.3 3.5 0s2.3 1.3 3.5 0s2.3-1.3 3.5 0s2.3 1.3 3.5 0'),
  ],
  'steam-turbine': (p) => [
    poly(
      [
        [5, 9],
        [19, 3.5],
        [19, 20.5],
        [5, 15],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9 10L9 14'),
    path('M12 9L12 15'),
    path('M15.5 7.5L15.5 16.5'),
    path('M2.5 12L5 12'),
    path('M19 12L21.5 12'),
  ],
  'biogas-digester': (p) => [
    path('M3 21v-8c0-4.5 4-7.5 9-7.5s9 3 9 7.5v8z'),
    path(
      'M12.5 8.5c.3 2.3 3 3.4 3 6a3.3 3.3 0 0 1-6.6 0c0-1.2.5-2.3 1.5-3.1.1 1 .7 1.6 1.4 1.6C13 12.5 11.6 11 12.5 8.5z',
    ),
    pline(
      [
        [12, 5.5],
        [12, 3],
        [17, 3],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'biomass-pellet': (p) => [
    poly(
      [
        [2.42, 15.83],
        [11.08, 10.83],
        [13.58, 15.17],
        [4.92, 20.17],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [12.64, 12.53],
        [21.57, 15.78],
        [19.86, 20.47],
        [10.93, 17.22],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [13.23, 3.2],
        [20.3, 10.27],
        [16.77, 13.8],
        [9.7, 6.73],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M3.5 8.5C3 4.5 6 3 10 3.5c0 4-2.5 6-6.5 5z'),
    path('M3.5 8.5L7 6'),
  ],
  'wood-chip-pile': (p) => [
    path('M2.5 20C6 19.5 8.5 9.5 12 9.5S18 19.5 21.5 20Z'),
    poly(
      [
        [9, 15],
        [11.5, 14],
        [12.5, 16],
        [10, 17],
      ],
      [0.3, 0.3, 0.3, 0.3],
      p,
    ),
    poly(
      [
        [13.5, 15.5],
        [16, 16.5],
        [14.5, 18],
      ],
      [0.3, 0.3, 0.3],
      p,
    ),
    poly(
      [
        [7, 5.5],
        [10.5, 4],
        [11.5, 6],
        [8, 7.5],
      ],
      [0.3, 0.3, 0.3, 0.3],
      p,
    ),
    poly(
      [
        [14.5, 4],
        [18, 6],
        [16, 8],
      ],
      [0.3, 0.3, 0.3],
      p,
    ),
  ],
  'hydrogen-tank': (p) => [
    rect(4.5, 5, 15, 16, R(5, p, 7.5)),
    path('M12 5V2.5M9.5 2.5h5'),
    path('M8 10.5v6M11.5 10.5v6M8 13.5h3.5'),
    path('M13.5 14.5c.3-1.5 3-1.3 2.8.2c-.2 1.1-1.8 2-2.8 3.3h3'),
  ],
  electrolyzer: (p) => [
    pline(
      [
        [3.5, 8],
        [3.5, 21],
        [20.5, 21],
        [20.5, 8],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M3.5 11L20.5 11'),
    path('M8.5 3v14M15.5 3v14'),
    round(12, 14.5, 1, p),
    round(12, 18, 0.5, p),
    path('M2.5 4.5h3M18.5 4.5h3M20 3v3'),
  ],
  'fuel-cell': (p) => [
    rect(5, 6, 14, 14, R(2, p, 7)),
    path('M9 6V3.5M15 6V3.5'),
    path('M2.5 10L5 10'),
    path('M19 16L21.5 16'),
    path('M12 9.5c1.8 2 2.9 3.6 2.9 5a2.9 2.9 0 0 1-5.8 0c0-1.4 1.1-3 2.9-5z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tidal-turbine': P(
    5,
    ['turn'],
    on([1, 2], [12, 12.5], pulse(1, { t: 0, w: 0.8, r: 60 })),
    on(0, [12, 4.67], wave(1, { n: 2, x: 0.6 })),
  ),
  'wave-buoy': P(6, ['lift'], lift([0, 1, 2], [12, 14.13], 1), on(3, [12, 14.68], wave(1, { n: 2, x: 0.6 }))),
  'geothermal-plant': P(
    6,
    ['flow'],
    on(5, [12, 20.5], wave(1, { n: 2, x: 0.8 })),
    on(3, [9.5, 2.9], pulse(1, { t: 0, w: 0.8, y: -1, x: 0.5 })),
  ),
  'steam-turbine': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'biogas-digester': P(3, ['flicker'], flicker(1, [12, 17.5])),
  'biomass-pellet': P(5, ['bounce'], lift(2, [15, 8.5], 1.2)),
  'wood-chip-pile': P(5, ['bounce'], lift([3, 4], [12.46, 5.92], 1.2)),
  'hydrogen-tank': P(4, ['press'], press(1, [12, 5], 1)),
  electrolyzer: P(
    6,
    ['flow'],
    on(3, [12, 14.5], wave(1, { n: 2, y: -0.8 })),
    on(4, [12, 18], pulse(1, { t: 0.2, w: 0.7, y: -1 })),
  ),
  'fuel-cell': P(5, ['flicker'], flicker(4, [12, 17.5])),
}
