// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'resting-heart-gauge': 'health',
  'cholesterol-test-strip': 'health',
  'heart-rate-chest-strap': 'health',
  'walking-heart': 'health',
  'salt-free-shaker': 'health',
  'smoking-pipe': 'health',
  cigarette: 'health',
  ashtray: 'health',
}

export const recipes: Record<string, Recipe> = {
  'resting-heart-gauge': () => [
    path('M3 11.5C3 6.5 7 2.5 12 2.5S21 6.5 21 11.5'),
    path('M11.65 9.15L8 6.5'),
    dot(12, 9.5),
    path('M12 21.5S6.5 18.5 6.5 14.5A3 3 0 0 1 12 12.8A3 3 0 0 1 17.5 14.5C17.5 18.5 12 21.5 12 21.5Z'),
  ],
  'cholesterol-test-strip': (p) => [
    rect(4, 2.5, 7.5, 19, R(2, p, 3.75)),
    rect(6.5, 5, 2.5, 2.5, R(0.5, p, 1.25)),
    rect(6.5, 10.5, 2.5, 2.5, R(0.5, p, 1.25)),
    path('M17.5 10C19.7 13 21 15 21 17A3.5 3.5 0 0 1 14 17C14 15 15.3 13 17.5 10Z'),
  ],
  'heart-rate-chest-strap': (p) => [
    rect(6.5, 10.5, 11, 9, R(3.5, p, 4.5)),
    path('M6.5 14C4 13.5 2.5 12 2.5 10C2.5 7 6.8 4.5 12 4.5S21.5 7 21.5 10C21.5 12 20 13.5 17.5 14'),
    path('M9 15L10.5 15L11.5 13L13 17L14 15L15 15'),
  ],
  'walking-heart': (p) => [
    path('M12 15S5 11.1 5 6.5A3.6 3.6 0 0 1 12 5.2A3.6 3.6 0 0 1 19 6.5C19 11.1 12 15 12 15Z'),
    pline(
      [
        [9, 13],
        [9, 18],
        [6, 21],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9 21L6 21'),
    pline(
      [
        [15, 13],
        [16, 18],
        [19, 20],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'salt-free-shaker': (p) => [
    poly(
      [
        [8, 9.5],
        [16, 9.5],
        [17.5, 20.5],
        [6.5, 20.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(7.5, 2.5, 9, 7, R(2.5, p, 3.5)),
    dot(12, 5),
    dot(10.5, 7),
    dot(13.5, 7),
    path('M3 3L21 21'),
  ],
  'smoking-pipe': () => [
    path('M13.5 10L21.5 10L21.5 15.5A5 5 0 0 1 12.5 18.5C10.5 16 8.5 15.5 2.5 15.5L2.5 12C7.5 12 10.5 12 13.5 14Z'),
    path('M17.5 7C16 5.5 18.5 4.5 17.5 2.5'),
  ],
  cigarette: (p) => [
    rect(2.5, 15.5, 19, 4.5, R(1.5, p, 2.25)),
    path('M7.5 15.5L7.5 20'),
    path('M16 12.5C16 10.5 13 10 13 8S15 5.5 15 3.5'),
    path('M20 12.5C20 11 18.5 10 18.5 8.5'),
  ],
  ashtray: (p) => [
    path('M3 14L21 14L19.3 19.5A1.5 1.5 0 0 1 17.9 20.5L6.1 20.5A1.5 1.5 0 0 1 4.7 19.5Z'),
    rect(11, 11, 10.5, 3, R(1, p, 1.5)),
    path('M14 11L14 14'),
    path('M8 10.5C8 9 6 8.5 6 7S7.5 5 7.5 3.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'resting-heart-gauge': P(4, ['beat'], pop(3, [12, 16.48], 0.15), swing(1, [12, 9.5], 10)),
  'cholesterol-test-strip': P(4, ['press'], press(3, [17.5, 20.5], 1)),
  'heart-rate-chest-strap': P(3, ['beat'], pop(2, [12, 15], 0.2)),
  'walking-heart': P(4, ['step'], swing([1, 2], [9, 13], 10), swing(3, [15, 13], -10)),
  'salt-free-shaker': P(6, ['rattle'], rattle([0, 1, 2, 3, 4], [12, 20.5], 0.8)),
  'smoking-pipe': P(2, ['drift'], lift(1, [17.38, 4.75], 1)),
  cigarette: P(4, ['drift'], lift([2, 3], [16.5, 8], 1)),
  ashtray: P(4, ['drift'], lift(3, [7, 7], 1)),
}
