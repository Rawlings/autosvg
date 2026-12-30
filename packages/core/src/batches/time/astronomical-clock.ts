// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pulse, wave } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'astronomical-clock': 'time',
  'station-clock': 'time',
  'chess-clock': 'time',
  'time-card-punch': 'time',
}

export const recipes: Record<string, Recipe> = {
  'astronomical-clock': (p) => [
    round(12, 12, 9.5, p),
    round(12, 9.5, 4, p),
    path('M11.65 11.65L15.25 15.25'),
    round(16, 16, 1, p),
    dot(12, 12),
    path('M12 2.5L12 5.5M2.5 12L5 12M19 12L21.5 12M12 19L12 21.5'),
  ],
  'station-clock': (p) => [
    path('M6 2.5L18 2.5'),
    path('M9.5 2.5L9.5 6.95M14.5 2.5L14.5 6.95'),
    round(12, 14, 7.5, p),
    path('M12 10V14H15'),
    path('M12 6.5V8M4.5 14H6M18 14H19.5M12 20V21.5'),
  ],
  'chess-clock': (p) => [
    rect(2.5, 8, 19, 13, R(2.5, p, 6.5)),
    round(7.5, 15, 3, p),
    round(16.5, 15, 3, p),
    rect(5, 3.5, 5, 4.5, R(1, p, 2.25)),
    rect(14, 6, 5, 2.5, R(0.75, p, 1.25)),
    path('M7.5 13.75V15L8.5 15.75M16.5 13.75V15L17.5 15.75'),
  ],
  'time-card-punch': (p) => [
    pline(
      [
        [7, 10.5],
        [7, 2.5],
        [17, 2.5],
        [17, 10.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M10 5H14M10 7.75H14'),
    rect(3.5, 10.5, 17, 11, R(2.5, p, 5.5)),
    round(12, 16, 3.5, p),
    path('M12 14.5V16H13.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'astronomical-clock': P(
    6,
    ['orbit'],
    on([2, 3], [12, 12], wave(1, { n: 1, r: 12 })),
    on(1, [12, 12], pulse(1, { t: 0.3, w: 0.7, r: 25 })),
  ),
  'station-clock': P(
    5,
    ['tick'],
    on(3, [12, 14], wave(1, { n: 2, r: 15 })),
    on(2, [12, 14], pulse(1, { t: 0.3, w: 0.6, s: 0.02 })),
  ),
  'chess-clock': P(
    6,
    ['press'],
    on(3, [7.5, 8], pulse(1, { t: 0, w: 0.6, y: 1 })),
    on(4, [16.5, 8.5], pulse(1, { t: 0.3, w: 0.6, y: -1 })),
  ),
  'time-card-punch': P(
    5,
    ['punch'],
    on([0, 1], [12, 6.5], pulse(1, { t: 0, w: 0.6, y: 1.5 })),
    on(4, [12, 16], pulse(1, { t: 0.4, w: 0.6, r: 30 })),
  ),
}
