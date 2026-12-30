// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  spoiler: 'transport',
  'mud-flap': 'transport',
  'tow-hitch': 'transport',
  'trailer-hitch-ball': 'transport',
  'trunk-organizer': 'transport',
  'dashboard-cluster': 'transport',
  'fuel-gauge': 'transport',
  'instrument-vent': 'transport',
}

export const recipes: Record<string, Recipe> = {
  spoiler: () => [
    path('M2.5 6.5C8.5 4.5 15.5 4.5 21.5 6.5L21.5 10C15.5 8.5 8.5 8.5 2.5 10Z'),
    path('M7.53 9.11L6.36 16.44'),
    path('M16.47 9.11L17.64 16.44'),
    path('M2.5 19C5 16.5 8 15.5 12 15.5S19 16.5 21.5 19'),
  ],
  'mud-flap': (p) => [
    round(9.5, 14, 5, p),
    round(9.5, 14, 1.5, p),
    path('M3 9.5C4.5 6 7 4.5 10 4.5S15.8 6 17.2 10L20 10'),
    rect(17, 10, 4, 9.5, R(1, p, 2)),
  ],
  'tow-hitch': (p) => [
    rect(2.5, 14.5, 9, 5, R(1, p, 2.5)),
    path('M11.5 15.5L15 15.5L15 12L19.5 12L19.5 16C19.5 17.4 18.4 18.5 17 18.5L11.5 18.5'),
    path('M15.5 12L16 9.5L18.5 9.5L19 12'),
    round(17.5, 6.5, 3, p),
    dot(6, 17),
  ],
  'trailer-hitch-ball': (p) => [
    round(12, 7.5, 4.5, p),
    path('M10 11.5C10 13.5 9.5 14.5 8.5 15.5L15.5 15.5C14.5 14.5 14 13.5 14 11.5'),
    rect(5.5, 15.5, 13, 3, R(1, p, 1.5)),
    pline(
      [
        [10, 18.5],
        [10, 21.5],
        [14, 21.5],
        [14, 18.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
  'trunk-organizer': (p) => [
    rect(3, 11, 18, 10, R(2, p, 5)),
    path('M9 11L9 21'),
    path('M15 11L15 21'),
    pline(
      [
        [5, 11],
        [5, 7],
        [5.75, 5.5],
        [5.75, 3],
        [7.25, 3],
        [7.25, 5.5],
        [8, 7],
        [8, 11],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    rect(11, 7, 8, 4, R(1, p, 2)),
  ],
  'dashboard-cluster': (p) => [
    path(
      'M2.5 17.5L2.5 14C2.5 9.5 5.3 6.5 9 6.5C10.5 6.5 11 7.3 12 7.3S13.5 6.5 15 6.5C18.7 6.5 21.5 9.5 21.5 14L21.5 17.5Z',
    ),
    round(7.5, 12.5, 2.5, p),
    round(16.5, 12.5, 2.5, p),
    dot(7.5, 12.5),
    dot(16.5, 12.5),
  ],
  'fuel-gauge': (p) => [
    path('M3 12C3 7 7 3 12 3S21 7 21 12'),
    path('M13.1 10.9L16.5 7.5'),
    round(12, 12, 1.5, p),
    path('M12 15.5C13.3 17.1 14 18.1 14 18.9A2 2 0 0 1 10 18.9C10 18.1 10.7 17.1 12 15.5Z'),
    path('M3 12L6 12'),
    path('M18 12L21 12'),
  ],
  'instrument-vent': (p) => [
    rect(3, 5, 18, 14, R(3, p, 7)),
    path('M6 9L18 9'),
    path('M6 12L18 12'),
    path('M6 15L18 15'),
    path('M12 10.5L12 13.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  spoiler: P(4, ['bounce'], lift(0, [12, 10], 1)),
  'mud-flap': P(4, ['swing'], swing(3, [19, 10], 10)),
  'tow-hitch': P(5, ['rattle'], rattle(ALL, [11.5, 11.5], 0.8)),
  'trailer-hitch-ball': P(4, ['swing'], swing(ALL, [12, 21.5], 8)),
  'trunk-organizer': P(5, ['bounce'], lift([3, 4], [12, 11], 1)),
  'dashboard-cluster': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'fuel-gauge': P(6, ['swing'], swing(1, [12, 12], 30)),
  'instrument-vent': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
}
