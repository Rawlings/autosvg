// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bubble-wrap-roll': 'industry',
  'packing-peanut': 'industry',
  'air-pillow': 'industry',
  'corner-protector': 'industry',
  'edge-protector': 'industry',
  'strapping-tool': 'industry',
  'strapping-band': 'industry',
  'stretch-wrap-roll': 'industry',
  'tape-gun': 'industry',
  'silica-gel-packet': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'bubble-wrap-roll': (p) => [
    rect(2.5, 3.5, 7, 17, R(3.5, p, 3.5)),
    pline(
      [
        [9.22, 5.5],
        [21.5, 5.5],
        [21.5, 18.5],
        [9.22, 18.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(13, 9.5, 1.5, p),
    round(18, 9.5, 1.5, p),
    round(13, 14.5, 1.5, p),
    round(18, 14.5, 1.5, p),
  ],
  'packing-peanut': () => [
    path('M4.5 9C2.5 7 2.5 4.5 5 3.5S9 4 9.5 6S11 8.5 13 9S16 12 15 14S11.5 15.5 10 13.5S6.5 11 4.5 9Z'),
    path('M14.5 3.5C16.5 2 19 3 19 5S18 7.5 19 9S22 11 21 13.5S17 15.5 16.5 13.5S17 11 15 9S12.5 5 14.5 3.5Z'),
    path('M4 16C5.5 14 8 14.5 8.5 16S10.5 17.5 12.5 18S15 20.5 13 21S9.5 21.5 8 20.5S2.5 18 4 16Z'),
  ],
  'air-pillow': () => [
    path('M3.5 3C8 4.5 16 4.5 20.5 3C19 6 19 8 20.5 11C16 9.5 8 9.5 3.5 11C5 8 5 6 3.5 3Z'),
    path('M3.5 13C8 14.5 16 14.5 20.5 13C19 16 19 18 20.5 21C16 19.5 8 19.5 3.5 21C5 18 5 16 3.5 13Z'),
    path('M8 7L10.5 7'),
    path('M8 17L10.5 17'),
  ],
  'corner-protector': (p) => [
    poly(
      [
        [3, 3],
        [21, 3],
        [21, 8],
        [8, 8],
        [8, 21],
        [3, 21],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [11, 21],
        [11, 11],
        [21, 11],
      ],
      [0, 1, 0],
      p,
    ),
    round(5.5, 5.5, 0.5, p),
    path('M15 15L18.5 18.5'),
  ],
  'edge-protector': (p) => [
    poly(
      [
        [2.5, 11.5],
        [6, 11.5],
        [6, 18],
        [12.5, 18],
        [12.5, 21.5],
        [2.5, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [2.65, 11.65],
        [11.5, 2.5],
        [15, 2.5],
        [15, 9],
        [21.5, 9],
        [21.5, 12.5],
        [12.35, 21.35],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M5.85 11.65L14.85 2.65'),
    path('M6.15 17.85L15.15 8.85'),
    path('M12.35 18.15L21.35 9.15'),
  ],
  'strapping-tool': (p) => [
    poly(
      [
        [4.5, 18],
        [4.5, 13],
        [8, 10],
        [14.5, 10],
        [14.5, 18],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(9.5, 14, 2, p),
    path('M11 10L18.01 4.89'),
    path('M16.5 3L20.5 8'),
    path('M2.5 21L21.5 21'),
  ],
  'strapping-band': (p) => [
    rect(3, 4, 18, 16, R(2, p, 8)),
    path('M9.5 4L9.5 10'),
    path('M14.5 4L14.5 10'),
    rect(7.5, 10, 9, 5, R(1, p, 2.5)),
    path('M9.5 15L9.5 20'),
    path('M14.5 15L14.5 20'),
  ],
  'stretch-wrap-roll': (p) => [
    rect(5, 3, 14, 10, R(2, p, 5)),
    path('M2.5 8L5 8'),
    path('M19 8L21.5 8'),
    path('M7 13L6 21C10 19 14 23 18 20L17 13'),
    path('M10 17.5L12 15.5'),
  ],
  'tape-gun': (p) => [
    round(9.5, 8.5, 6, p),
    round(9.5, 8.5, 2, p),
    poly(
      [
        [14, 12.5],
        [18, 11.5],
        [21.5, 19.5],
        [17.5, 21.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    pline(
      [
        [2.5, 11.5],
        [4, 17.5],
        [15.89, 17.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'silica-gel-packet': (p) => [
    rect(4.5, 3, 15, 18, R(1.5, p, 7.5)),
    path('M4.5 7L19.5 7'),
    path('M4.5 17L19.5 17'),
    round(9.5, 10.5, 1, p),
    round(14.5, 11, 1, p),
    round(11.5, 14, 1, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bubble-wrap-roll': P(6, ['unroll'], pop([2, 3, 4, 5], [15.5, 12], 0.12)),
  'packing-peanut': P(3, ['bounce'], lift(0, [9.22, 9.23], 1), lift([1, 2], [12.47, 12.05], -0.9)),
  'air-pillow': P(4, ['puff'], pop(ALL, [12, 12], 0.08)),
  'corner-protector': P(4, ['fit'], lift([0, 2], [21, 21], 0.9)),
  'edge-protector': P(5, ['slide'], rattle(ALL, [12, 12], 0.9)),
  'strapping-tool': P(5, ['ratchet'], swing([2, 3], [11, 10], 8)),
  'strapping-band': P(6, ['cinch'], rattle(3, [12, 12.5], 0.9)),
  'stretch-wrap-roll': P(5, ['unroll'], lift([3, 4], [12, 13], 1)),
  'tape-gun': P(4, ['tape'], rattle(ALL, [11.7, 11.62], 0.9)),
  'silica-gel-packet': P(6, ['shake'], rattle(ALL, [12, 12], 1)),
}
