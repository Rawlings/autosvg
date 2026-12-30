// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'vernier-protractor': 'instruments',
  'depth-micrometer': 'instruments',
  'bore-micrometer': 'instruments',
  'snap-gauge': 'instruments',
  'pin-gauge-set': 'instruments',
  'radius-gauge': 'instruments',
  'go-no-go-gauge': 'instruments',
}

export const recipes: Record<string, Recipe> = {
  'vernier-protractor': (p) => [
    path('M3 15c0-5 4-9 9-9s9 4 9 9z'),
    round(12, 12, 1.5, p),
    path('M12 12L20 4'),
    path('M3 19L21 19'),
  ],
  'depth-micrometer': (p) => [
    rect(3, 13, 18, 3.5, R(1, p, 1.75)),
    rect(9.5, 7, 5, 6, R(0.5, p, 2.5)),
    rect(8.5, 2.5, 7, 4.5, R(1, p, 2.25)),
    path('M12 16.5L12 21.5'),
  ],
  'bore-micrometer': (p) => [
    rect(9, 2.5, 6, 5, R(1, p, 2.5)),
    rect(10, 7.5, 4, 7, R(0.5, p, 2)),
    poly(
      [
        [8, 14.5],
        [16, 14.5],
        [14, 19],
        [10, 19],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M3 17L9.04 17'),
    path('M14.96 17L21 17'),
    path('M12 19L12 21.5'),
  ],
  'snap-gauge': () => [
    path(
      'M20 4L8 4C5.8 4 4 5.8 4 8L4 16C4 18.2 5.8 20 8 20L20 20L20 15L11 15C10.4 15 10 14.6 10 14L10 10C10 9.4 10.4 9 11 9L20 9Z',
    ),
    path('M15 9L15 12.5'),
    path('M15 11.5L15 15'),
  ],
  'pin-gauge-set': (p) => [
    rect(3, 14, 18, 7, R(2, p, 3.5)),
    rect(5.5, 6, 2, 8, R(1, p, 1)),
    rect(10.5, 3, 3, 11, R(1, p, 1.5)),
    rect(16, 5, 4, 9, R(1, p, 2)),
  ],
  'radius-gauge': (p) => [
    round(6, 18, 2.5, p),
    path('M7.5 16L15 6C16 4.7 18 4.7 19 6S20 9 19 10L8.47 18.41'),
    path('M5 15.8L5.5 6C5.6 4 9 4 9.1 6L9 12'),
    dot(6, 18),
  ],
  'go-no-go-gauge': (p) => [
    rect(2.5, 7.5, 6, 9, R(1, p, 3)),
    rect(16.5, 9.5, 5, 5, R(1, p, 2.5)),
    rect(8.5, 10.5, 8, 3, R(0.5, p, 1.5)),
    path('M5.5 7.5L5.5 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'vernier-protractor': P(4, ['swing'], swing(2, [12, 12], -20)),
  'depth-micrometer': P(4, ['press'], press(3, [12, 16.5], 1)),
  'bore-micrometer': P(6, ['press'], press([3, 4], [12, 17], 0.8)),
  'snap-gauge': P(3, ['press'], press(1, [15, 9], 0.8)),
  'pin-gauge-set': P(4, ['lift'], lift(2, [12, 8.5], 1.2)),
  'radius-gauge': P(4, ['swing'], swing(2, [6, 18], -10)),
  'go-no-go-gauge': P(4, ['press'], press([0, 3], [2.5, 12], 1)),
}
