// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'check-valve': 'industry',
  'pressure-relief-valve': 'industry',
  'mixing-valve': 'industry',
  'float-valve': 'industry',
  'flush-valve': 'industry',
  stopcock: 'industry',
  'hose-bib': 'industry',
  'pipe-clamp': 'industry',
  'pipe-bracket': 'industry',
  'pipe-hanger': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'check-valve': () => [
    path('M2.5 4.5L21.5 4.5'),
    path('M2.5 19.5L21.5 19.5'),
    path('M9 4.5L14 19.5'),
    path('M2.5 12L8 12'),
    path('M15 12L21.5 12'),
    path('M18.5 9L21.5 12L18.5 15'),
  ],
  'pressure-relief-valve': () => [
    path('M5.5 13L13.5 13L13.5 16L19 16L19 20L13.5 20L13.5 21.5L5.5 21.5Z'),
    path('M9.5 13L12.5 11.5L6.5 9L12.5 6.5L6.5 4L9.5 3'),
    path('M5.5 3L13.5 3'),
  ],
  'mixing-valve': (p) => [
    poly(
      [
        [2.5, 11.5],
        [21.5, 11.5],
        [21.5, 17],
        [15, 17],
        [15, 21.5],
        [9, 21.5],
        [9, 17],
        [2.5, 17],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(8.5, 2.5, 7, 5, R(2, p, 2.5)),
    path('M12 7.5L12 11.5'),
    path('M12 2.5L12 5'),
    path('M4.5 6L4.5 9.5M2.75 7.75L6.25 7.75'),
    path('M17.75 7.75L21.25 7.75'),
  ],
  'float-valve': (p) => [
    round(17, 12.5, 4, p),
    path('M6.5 7.5L13.42 10.71'),
    rect(2.5, 5, 4, 5, R(1, p, 2)),
    path('M4.5 3L4.5 5'),
    path('M2.5 19.5C4.1 18 5.6 18 7.2 19.5S10.4 21 12 19.5S15.1 18 16.7 19.5S19.9 21 21.5 19.5'),
  ],
  'flush-valve': (p) => [
    path('M3.5 4.5C3.5 3.7 4.6 3 6 3S8.5 3.7 8.5 4.5S7.4 6 6 6S3.5 5.3 3.5 4.5Z'),
    path('M3.5 4.5L3.5 18.5M8.5 4.5L8.5 18.5'),
    path('M8.5 15C10.5 11 15 9 19 10L20 12.5C16 12 12 13 8.5 15Z'),
    pline(
      [
        [11.5, 18.5],
        [11.5, 17],
        [19.5, 17],
        [19.5, 18.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M3.5 18.5L21.5 18.5'),
    path('M12.5 18.5L12.5 21.5M18.5 18.5L18.5 21.5'),
    round(19.5, 7.5, 1, p),
    round(19.5, 4, 1, p),
  ],
  stopcock: (p) => [
    rect(2.5, 14, 5, 6, R(1, p, 2.5)),
    rect(16.5, 14, 5, 6, R(1, p, 2.5)),
    rect(7.5, 12.5, 9, 9, R(2.5, p, 4.5)),
    path('M12 12.5L12 5'),
    path('M6 5L18 5'),
    path('M6 3.5L6 6.5'),
    path('M18 3.5L18 6.5'),
  ],
  'hose-bib': (p) => [
    path('M4 4.5L4 16.5'),
    path('M4 8.5L14 8.5C17.5 8.5 19.5 11 19.5 14.5L19.5 17'),
    path('M4 13L13.5 13C14.5 13 15 13.5 15 14.5L15 17'),
    rect(14.5, 17, 5.5, 3, R(0.5, p, 1.5)),
    path('M11 8.5L11 4'),
    path('M7.5 4L14.5 4'),
  ],
  'pipe-clamp': (p) => [
    path('M2.5 18.5L5 18.5L5 12A7 7 0 0 1 19 12L19 18.5L21.5 18.5'),
    round(12, 13.5, 4.5, p),
    dot(3.5, 15.5),
    dot(20.5, 15.5),
  ],
  'pipe-bracket': (p) => [
    path('M3 2.5L3 21'),
    path('M3 14L21.5 14'),
    path('M3 21L11 14'),
    round(14.5, 9, 5, p),
    round(14.5, 9, 2.5, p),
  ],
  'pipe-hanger': (p) => [path('M3 3L21 3'), path('M12 3L12 8.5'), round(12, 15, 6.5, p), round(12, 15, 4, p)],
}

export const poses: Record<string, PoseSpec> = {
  'check-valve': P(6, ['swing'], swing(2, [9, 4.5], -14)),
  'pressure-relief-valve': P(3, ['press'], press([1, 2], [9.5, 13], 1)),
  'mixing-valve': P(6, ['swing'], swing(3, [12, 5], 40)),
  'float-valve': P(5, ['swing'], swing([0, 1], [6, 7.5], 8)),
  'flush-valve': P(8, ['lift'], lift([2, 6, 7], [14.5, 9], 1)),
  stopcock: P(7, ['swing'], swing([3, 4, 5, 6], [12, 12.5], 10)),
  'hose-bib': P(6, ['swing'], swing([4, 5], [11, 8.5], 10)),
  'pipe-clamp': P(4, ['press'], press(0, [12, 18.5], 1)),
  'pipe-bracket': P(5, ['rattle'], rattle([3, 4], [14.5, 9], 0.8)),
  'pipe-hanger': P(4, ['swing'], swing([1, 2, 3], [12, 3], 10)),
}
