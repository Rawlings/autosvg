// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  bullhorn: 'photo',
  'boom-pole': 'photo',
  'shotgun-microphone': 'photo',
  'lavalier-mic': 'photo',
  'field-recorder': 'photo',
  'light-stand': 'photo',
  softbox: 'photo',
  'barn-door-light': 'photo',
  'fresnel-light': 'photo',
}

export const recipes: Record<string, Recipe> = {
  bullhorn: (p) => [
    poly(
      [
        [7, 9],
        [18, 4],
        [18, 19],
        [7, 14],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(3, 9, 4, 5, R(1.5, p, 2)),
    path('M8.43 14.65L9.5 20L12.5 20L11.5 16'),
    path('M21 9.5L21 13.5'),
  ],
  'boom-pole': (p) => [
    rect(10.5, 3, 11, 7, R(3.5, p, 3.5)),
    path('M3 21L15 10'),
    path('M3 21L6.12 18.14'),
    path('M14 3L14 10'),
    path('M18 3L18 10'),
  ],
  'shotgun-microphone': (p) => [
    rect(2.5, 5.5, 19, 5, R(2.5, p, 2.5)),
    path('M12 5.5L12 10.5'),
    path('M15 5.5L15 10.5'),
    path('M18 5.5L18 10.5'),
    path('M7 10.5L7 15.5'),
    rect(4, 15.5, 6, 3, R(1, p, 1.5)),
  ],
  'lavalier-mic': (p) => [
    rect(5, 3, 6, 8, R(3, p, 3)),
    path('M5 7L11 7'),
    rect(6, 11, 4, 4, R(1, p, 2)),
    path('M8 15C8 23 18.5 23 18.5 16C18.5 12 17 11 19 6'),
  ],
  'field-recorder': (p) => [
    rect(6, 10, 12, 11.5, R(2.5, p, 5.75)),
    rect(9, 13, 6, 3.5, R(1, p, 1.75)),
    poly(
      [
        [9.18, 2.52],
        [11.86, 4.77],
        [8.32, 8.98],
        [5.64, 6.73],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [12.14, 4.77],
        [14.82, 2.52],
        [18.36, 6.73],
        [15.68, 8.98],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7.11 7.97L9 10'),
    path('M16.89 7.97L15 10'),
  ],
  'light-stand': (p) => [
    rect(7, 2.5, 10, 6, R(2, p, 3)),
    path('M12 8.5L12 15'),
    path('M5.5 21.5L12 15L18.5 21.5'),
    path('M12 15L12 21.5'),
    path('M8.75 18.25L15.25 18.25'),
  ],
  softbox: (p) => [
    poly(
      [
        [4, 3],
        [14, 7],
        [14, 12],
        [4, 16],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7.5 4.5L7.5 14.5'),
    rect(14, 7.5, 3.5, 4, R(1, p, 1.75)),
    path('M15.5 11.5L15.5 21'),
    path('M11.5 21L19.5 21'),
  ],
  'barn-door-light': (p) => [
    rect(8, 8, 8, 8, R(1, p, 4)),
    poly(
      [
        [8, 8],
        [6, 3],
        [18, 3],
        [16, 8],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [8, 16],
        [6, 21],
        [18, 21],
        [16, 16],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [8, 8],
        [3, 6],
        [3, 18],
        [8, 16],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [16, 8],
        [21, 6],
        [21, 18],
        [16, 16],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(12, 12, 2, p),
  ],
  'fresnel-light': (p) => [
    round(12, 9.5, 7, p),
    round(12, 9.5, 3.5, p),
    path('M3 9.5L3 12C3 16.5 7 18.5 12 18.5S21 16.5 21 12L21 9.5'),
    path('M3 9.5L5 9.5'),
    path('M19 9.5L21 9.5'),
    path('M12 18.5L12 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  bullhorn: P(4, ['shake'], rattle(ALL, [12, 12.28], 0.8)),
  'boom-pole': P(5, ['dip'], swing(ALL, [3, 21], 6)),
  'shotgun-microphone': P(6, ['aim'], press([0, 1, 2, 3], [12, 8], 1)),
  'lavalier-mic': P(4, ['sway'], swing(ALL, [8, 3], 6)),
  'field-recorder': P(6, ['record'], pop(1, [12, 14.75], 0.15)),
  'light-stand': P(5, ['raise'], lift(0, [12, 5.5], 1)),
  softbox: P(5, ['glow'], swing([0, 1, 2], [15.5, 11.5], 8)),
  'barn-door-light': P(6, ['open'], pop(ALL, [12, 12], 0.08)),
  'fresnel-light': P(6, ['tilt'], swing([0, 1], [12, 9.5], 8)),
}
