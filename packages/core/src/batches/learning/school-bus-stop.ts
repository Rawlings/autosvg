// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'school-bus-stop': 'learning',
  'pencil-sharpener': 'learning',
  'ring-binder': 'learning',
  diploma: 'learning',
  certificate: 'learning',
}

export const recipes: Record<string, Recipe> = {
  'school-bus-stop': (p) => [
    poly(
      [
        [12, 2.5],
        [21, 9],
        [21, 16.5],
        [3, 16.5],
        [3, 9],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(8, 7.5, 8, 5.5, R(1.5, p, 2.75)),
    path('M8 10.5L16 10.5'),
    dot(9.5, 14),
    dot(14.5, 14),
    path('M12 16.5L12 21.5'),
  ],
  'pencil-sharpener': (p) => [
    path('M9 2.5L15 2.5L15 9L12 13.5L9 9Z'),
    path('M9 9L15 9'),
    poly(
      [
        [4, 11],
        [9.2, 11],
        [12, 15.5],
        [14.8, 11],
        [20, 11],
        [20, 21.5],
        [4, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(12, 18, 1.5, p),
    path('M15 7C17 4.5 21 5 20.5 7.5S17.5 9 18 7.5'),
  ],
  'ring-binder': (p) => [
    rect(3.5, 3, 8.5, 18, R(1.5, p, 4.25)),
    rect(12, 3, 8.5, 18, R(1.5, p, 4.25)),
    path('M6 7H9.5M14.5 7H18'),
    round(8, 16.5, 2, p),
    round(16.5, 16.5, 2, p),
  ],
  diploma: (p) => [
    rect(2.5, 4, 19, 8, R(4, p, 4)),
    path('M6.5 4C9.2 4.5 9.2 11.5 6.5 12'),
    round(14, 12, 3, p),
    path('M12.3 14.41L12.3 20L14 18.5L15.7 20L15.7 14.41'),
  ],
  certificate: (p) => [
    path('M11.5 17.5H4.5C3.4 17.5 2.5 16.6 2.5 15.5V5.5C2.5 4.4 3.4 3.5 4.5 3.5H19.5C20.6 3.5 21.5 4.4 21.5 5.5V11'),
    path('M6.5 8L17.5 8'),
    path('M6.5 12L10.5 12'),
    round(16.5, 14.5, 3, p),
    path('M14.7 16.9V21.5L16.5 20L18.3 21.5V16.9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'school-bus-stop': P(6, ['swing'], swing(ALL, [12, 21.5], 5)),
  'pencil-sharpener': P(5, ['twist'], swing([0, 1], [12, 9], 8)),
  'ring-binder': P(5, ['lift'], lift([1, 2, 4], [13.25, 21], 1.2)),
  diploma: P(4, ['swing'], swing([2, 3], [14, 12], 8)),
  certificate: P(5, ['pop'], pop([3, 4], [16.5, 14.5], 0.12)),
}
