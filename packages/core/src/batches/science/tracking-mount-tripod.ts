// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pop, press, pulse, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tracking-mount-tripod': 'science',
  'dew-shield': 'science',
  'bahtinov-mask': 'science',
  'solar-filter': 'science',
  'diagonal-mirror': 'science',
  'barlow-lens': 'science',
  'filter-wheel': 'science',
  'dome-slit': 'science',
  'interferometer-array': 'science',
}

export const recipes: Record<string, Recipe> = {
  'tracking-mount-tripod': (p) => [
    rect(7, 8, 10, 7, R(2, p, 3.5)),
    round(12, 11.5, 1.5, p),
    path('M6.5 5.5C9 2.5 15 2.5 17.5 5.5'),
    path('M17.5 3L17.5 5.5L15 5.5'),
    path('M9 15L5 21.5'),
    path('M15 15L19 21.5'),
    path('M12 15L12 21.5'),
  ],
  'dew-shield': (p) => [
    poly(
      [
        [2.5, 16],
        [10, 12],
        [12.5, 16.5],
        [5, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [8.5, 10.5],
        [17, 6],
        [21.5, 14],
        [13, 18.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M5.5 4C7 6 8 7.2 8 8.3A2.5 2.5 0 0 1 3 8.3C3 7.2 4 6 5.5 4Z'),
  ],
  'bahtinov-mask': (p) => [
    round(12, 12, 9.5, p),
    path('M12 2.5L12 21.5'),
    path('M12 12L21.5 12'),
    path('M5 8.5L9.5 8.5M4.5 12L9.5 12M5 15.5L9.5 15.5'),
    path('M14.5 7.5L17 6M15.5 10L18.5 8.2'),
    path('M15.5 14L18.5 15.8M14.5 16.5L17 18'),
  ],
  'solar-filter': (p) => [
    rect(9, 9, 12.5, 12.5, R(2.5, p, 6.25)),
    path('M15.5 9C15 6 12.8 4.5 10.2 4.5C7 4.5 4.5 7 4.5 10.2C4.5 12.8 6 15 9 15.5'),
    path('M12.5 17L17 12.5'),
    path('M10 3L10 2.5'),
    path('M3 10L2.5 10'),
    path('M4 4L4.8 4.8M16 4L15.2 4.8M4 16L4.8 15.2'),
  ],
  'diagonal-mirror': (p) => [
    poly(
      [
        [10, 19.5],
        [19.5, 10],
        [21.5, 12],
        [12, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M2.5 15L15 15L15 3.21'),
    pline(
      [
        [12, 6],
        [15, 3],
        [18, 6],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'barlow-lens': (p) => [
    rect(8, 2.5, 8, 3, R(0.8, p, 1.5)),
    rect(6, 5.5, 12, 12, R(1.5, p, 6)),
    path('M9 8.5L15 8.5C13.5 10.3 13.5 12.7 15 14.5L9 14.5C10.5 12.7 10.5 10.3 9 8.5Z'),
    rect(8.5, 17.5, 7, 4, R(0.8, p, 2)),
  ],
  'filter-wheel': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 1, p),
    round(12, 7, 2, p),
    round(16.5, 10.5, 2, p),
    round(15, 16, 2, p),
    round(9, 16, 2, p),
    round(7.5, 10.5, 2, p),
  ],
  'dome-slit': (p) => [
    path('M3 18.5C3 11 6.5 6 12 5.5'),
    path('M19.5 10C20.5 12.2 21 15 21 18.5'),
    poly(
      [
        [9.5, 11.5],
        [17, 2.5],
        [20.5, 5.5],
        [13, 14.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3 18.5L21 18.5'),
    path('M2.5 21.5L21.5 21.5'),
  ],
  'interferometer-array': () => [
    path('M2.5 5.5C1.7 9.5 5 13 10 12Z'),
    path('M13 5.5C12.2 9.5 15.5 13 20.5 12Z'),
    path('M6.2 8.7L8.5 6'),
    path('M16.7 8.7L19 6'),
    path('M6 11.84L6 19'),
    path('M16.5 11.84L16.5 19'),
    path('M2.5 19L21.5 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tracking-mount-tripod': P(7, ['swing'], swing([0, 1, 2, 3], [12, 15], 8)),
  'dew-shield': P(3, ['lift'], lift(2, [5.5, 7.4], 1), on(1, [15, 12.25], pulse(1, { t: 0.2, w: 0.8, s: 0.05 }))),
  'bahtinov-mask': P(6, ['swing'], swing([0, 1, 2, 3, 4, 5], [12, 12], 20)),
  'solar-filter': P(6, ['pop'], pop([1, 3, 4, 5], [10, 10], 0.1)),
  'diagonal-mirror': P(3, ['lift'], lift(2, [15, 4.6], 1), lift(1, [8.75, 9.11], 0.8)),
  'barlow-lens': P(4, ['press'], press(0, [12, 4], 0.8), lift(3, [12, 19.5], 1)),
  'filter-wheel': P(7, ['swing'], swing([2, 3, 4, 5, 6], [12, 12], 30)),
  'dome-slit': P(5, ['swing'], swing(2, [11.5, 13], 10)),
  'interferometer-array': P(7, ['swing'], swing([0, 2], [6, 12.3], 10), swing([1, 3], [16.5, 12.3], 10)),
}
