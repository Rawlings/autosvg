// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'band-clamp': 'tools',
  'bench-dog': 'tools',
  'log-splitter': 'tools',
  'sharpening-guide': 'tools',
  'pocket-hole-jig': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'band-clamp': (p) => [
    rect(3, 3, 4, 4, R(1, p, 2)),
    rect(17, 3, 4, 4, R(1, p, 2)),
    rect(3, 13.5, 4, 4, R(1, p, 2)),
    rect(17, 13.5, 4, 4, R(1, p, 2)),
    path('M7 5L17 5M19 7L19 13.5M5 7L5 13.5M7 15.5L9.5 15.5M14.5 15.5L17 15.5'),
    path('M9.5 13.5L14.5 13.5L14.5 17.5L9.5 17.5ZM12.5 17.5L17.5 21.5'),
  ],
  'bench-dog': (p) => [
    rect(2.5, 12, 19, 4.5, R(1, p, 2.25)),
    rect(5, 4, 4.5, 8, R(1, p, 2.25)),
    rect(9.5, 7.5, 12, 4.5, R(0.5, p, 2.25)),
    pline(
      [
        [5.8, 16.5],
        [5.8, 20],
        [8.8, 20],
        [8.8, 16.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'log-splitter': (p) => [
    path('M3 20.5L21 20.5'),
    pline(
      [
        [19, 20.5],
        [19, 3.5],
        [9, 3.5],
        [9, 7.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    poly(
      [
        [5, 7.5],
        [13, 7.5],
        [9, 13],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    rect(4.5, 13, 9, 7.5, R(1, p, 3.75)),
    path('M9 13L7.8 15.5L9.5 17.5'),
  ],
  'sharpening-guide': (p) => [
    rect(2.5, 17, 13, 4, R(1, p, 2)),
    path('M7 17L18.5 5.5'),
    pline(
      [
        [6, 17],
        [4.5, 15.5],
        [17, 3],
        [18.5, 5.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    round(18, 18, 3, p),
    path('M13 11L18 15'),
  ],
  'pocket-hole-jig': (p) => [
    rect(4, 12, 16, 8.5, R(2, p, 4.25)),
    path('M6 2.5L11.5 17'),
    path('M5.5 8L10.5 6'),
    path('M15 12L17.5 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'band-clamp': P(6, ['crank'], press([0, 1, 2, 3], [12, 10.25], 0.12)),
  'bench-dog': P(4, ['press'], press([1, 3], [7.25, 20], 1)),
  'log-splitter': P(5, ['split'], press(2, [9, 7.5], 1.5)),
  'sharpening-guide': P(5, ['slide'], rattle([1, 2, 3, 4], [12.85, 12.15], 1.2)),
  'pocket-hole-jig': P(4, ['drill'], rattle([1, 2], [8.5, 9.75], 1)),
}
