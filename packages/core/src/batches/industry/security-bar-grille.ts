// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'security-bar-grille': 'industry',
  peephole: 'industry',
  'mail-slot': 'industry',
  deadbolt: 'industry',
  'mortise-lock-case': 'industry',
  'lock-cylinder': 'industry',
  'key-blank': 'industry',
  'key-cutting-machine': 'industry',
  'lock-pick': 'industry',
  'panic-bar': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'security-bar-grille': () => [
    path('M4 21L4 10C4 5.8 7.6 3 12 3S20 5.8 20 10L20 21Z'),
    path('M9 3.5L9 21'),
    path('M15 3.5L15 21'),
    path('M4 15L20 15'),
  ],
  peephole: (p) => [
    pline(
      [
        [4.5, 21],
        [4.5, 3],
        [19.5, 3],
        [19.5, 21],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    round(12, 9, 3, p),
    dot(12, 9),
    dot(15.5, 15.5),
    path('M2.5 21L21.5 21'),
  ],
  'mail-slot': (p) => [
    pline(
      [
        [6, 11],
        [2.5, 11],
        [2.5, 21],
        [21.5, 21],
        [21.5, 11],
        [19, 11],
      ],
      [0, 2, 2, 2, 2, 0],
      p,
    ),
    pline(
      [
        [9, 16.5],
        [6, 6],
        [15.5, 3.3],
        [19.27, 16.5],
      ],
      [0, 0.8, 0.8, 0],
      p,
    ),
    pline(
      [
        [6.29, 6.16],
        [12, 8.5],
        [15.34, 3.59],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M5.5 16.5L19.27 16.5'),
  ],
  deadbolt: (p) => [
    rect(3, 5, 11, 14, R(2, p, 5.5)),
    rect(14, 9.5, 7, 5, R(1, p, 2.5)),
    round(8.5, 12, 2.5, p),
    path('M8.5 9.5L8.5 14.5'),
  ],
  'mortise-lock-case': (p) => [
    rect(4, 4, 12.5, 16, R(1.5, p, 6.25)),
    path('M16.5 2.5L16.5 21.5'),
    poly(
      [
        [16.5, 6],
        [20.5, 7],
        [20.5, 10],
        [16.5, 10],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(16.5, 14, 4, 3.5, R(0.5, p, 1.75)),
    round(10.5, 8.5, 2, p),
    path('M10.5 13.5L10.5 16.5'),
  ],
  'lock-cylinder': () => [
    path(
      'M8.5 12.5L8.5 19C8.5 20.2 9.3 21 10.5 21L13.5 21C14.7 21 15.5 20.2 15.5 19L15.5 12.5C16.7 11.5 17.5 10 17.5 8.3C18 5 15.3 2.5 12 2.5S6 5 6 8.3C6 10 6.8 11.5 8.5 12.5Z',
    ),
    path('M12 6L12 10.5'),
    dot(12, 17),
  ],
  'key-blank': (p) => [
    round(7, 12, 4.5, p),
    dot(6, 12),
    poly(
      [
        [11.5, 10.5],
        [19.5, 10.5],
        [21.5, 12],
        [19.5, 13.5],
        [11.5, 13.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'key-cutting-machine': (p) => [
    rect(3, 18, 18, 3.5, R(1.5, p, 1.75)),
    poly(
      [
        [14, 2.5],
        [15.1, 4.1],
        [17.1, 3.6],
        [16.9, 5.7],
        [18.5, 7],
        [16.9, 8.3],
        [17.1, 10.4],
        [15.1, 9.9],
        [14, 11.5],
        [12.9, 9.9],
        [10.9, 10.4],
        [11.1, 8.3],
        [9.5, 7],
        [11.1, 5.7],
        [10.9, 3.6],
        [12.9, 4.1],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
    dot(14, 7),
    round(5, 13, 2.5, p),
    pline(
      [
        [7.49, 13.2],
        [11, 13.2],
        [12.5, 14.7],
        [14, 13.2],
        [15.5, 14.7],
        [17, 13.2],
        [21, 13.2],
      ],
      [0, 0.3, 0.3, 0.3, 0.3, 0.3, 0],
      p,
    ),
    path('M12.5 14.58L12.5 18'),
  ],
  'lock-pick': (p) => [
    rect(10, 9.5, 11.5, 12, R(2.5, p, 5.75)),
    path('M12.5 9.5L12.5 7C12.5 2.3 19 2.3 19 7L19 9.5'),
    path(
      'M14.7 18.3L15.2 15C14.7 14.6 14.5 14.1 14.5 13.6C14.5 12.6 15.3 11.8 16.3 11.8S18.1 12.6 18.1 13.6C18.1 14.1 17.8 14.7 17.3 15L17.8 18.3Z',
    ),
    pline(
      [
        [2.5, 10.5],
        [6, 14],
        [14.6, 14],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [3, 21.5],
        [3, 18.3],
        [14.7, 18.3],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'panic-bar': (p) => [
    pline(
      [
        [3.5, 21.5],
        [3.5, 2.5],
        [20.5, 2.5],
        [20.5, 21.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    rect(3.5, 10, 3.5, 6, R(0.5, p, 1.75)),
    rect(17, 10, 3.5, 6, R(0.5, p, 1.75)),
    rect(7, 11, 10, 3, 0),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'security-bar-grille': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  peephole: P(5, ['pop'], pop([1, 2], [12, 9], 0.12)),
  'mail-slot': P(4, ['press'], press([1, 2], [12.73, 3.49], 1)),
  deadbolt: withStates(P(4, ['press', 'open'], press(1, [14, 12], 1), on(1, ramp(2, { x: -4, y: 0 }))), ['open']),
  'mortise-lock-case': P(6, ['press'], press([2, 3], [16.5, 11.82], 1)),
  'lock-cylinder': P(3, ['swing'], swing(1, [12, 8.25], 40)),
  'key-blank': P(3, ['rattle'], rattle(ALL, [11.83, 12], 1)),
  'key-cutting-machine': P(6, ['rattle'], rattle([1, 2], [14, 7], 0.8)),
  'lock-pick': P(5, ['rattle'], rattle(3, [8.55, 12.25], 1)),
  'panic-bar': P(4, ['press'], press([1, 2, 3], [12, 16], 1)),
}
