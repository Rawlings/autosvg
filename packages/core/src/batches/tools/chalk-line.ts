// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'chalk-line': 'tools',
  'builder-square': 'tools',
  'laser-level': 'tools',
  'optical-level': 'tools',
  'total-station': 'tools',
  'survey-prism': 'tools',
  'wrecking-bar': 'tools',
  'cat-claw-bar': 'tools',
  'demolition-hammer': 'tools',
  'rotary-hammer-drill': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'chalk-line': (p) => [
    path('M8 3.5C4.7 3.5 2.5 6 2.5 9S4.7 14.5 8 14.5C11 14.5 13 11.5 15.5 9C13 6.5 11 3.5 8 3.5Z'),
    round(8, 9, 2, p),
    pline(
      [
        [15.5, 9],
        [21, 9],
        [21, 12.5],
        [19, 12.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M2.5 19.5L21.5 19.5'),
    path('M9 17L8 14.5M15 17L16 15.5'),
  ],
  'builder-square': (p) => [
    poly(
      [
        [3.5, 2.5],
        [8.5, 2.5],
        [8.5, 15.5],
        [21.5, 15.5],
        [21.5, 20.5],
        [3.5, 20.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M3.5 7L5.5 7'),
    path('M3.5 11.5L5.5 11.5'),
    path('M12.5 20.5L12.5 18.5'),
    path('M17 20.5L17 18.5'),
  ],
  'laser-level': (p) => [
    rect(3.5, 11.5, 10, 10, R(2, p, 5)),
    round(8.5, 16.5, 2.5, p),
    path('M16 16.5L17.5 16.5'),
    path('M19.5 16.5L21 16.5'),
    path('M8.5 7L8.5 9'),
    path('M8.5 3L8.5 4.5'),
  ],
  'optical-level': (p) => [
    rect(5, 4.5, 12, 6, R(1.5, p, 3)),
    rect(17, 3.5, 3.5, 8, R(1, p, 1.75)),
    path('M2.5 7.5L5 7.5'),
    path('M11 10.5L11 14'),
    path('M7 14L15 14'),
    path('M8.5 14L5 21.5'),
    path('M13.5 14L17 21.5'),
  ],
  'total-station': (p) => [
    path('M6.5 4L6.5 10C6.5 11.5 7.5 12.5 9 12.5L15 12.5C16.5 12.5 17.5 11.5 17.5 10L17.5 4'),
    round(12, 6.5, 2.5, p),
    path('M12 12.5L12 20.5'),
    path('M11 12.5L6 20.5'),
    path('M13 12.5L18 20.5'),
  ],
  'survey-prism': (p) => [
    round(12, 8, 5.5, p),
    poly(
      [
        [12, 5],
        [15, 10],
        [9, 10],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M12 13.5L12 21.5'),
    path('M12 16L7.5 21.5'),
    path('M12 16L16.5 21.5'),
  ],
  'wrecking-bar': () => [
    path(
      'M2.55 17.13L6.07 14.71L11.52 6.93C13.24 4.47 16.47 3.69 18.93 5.41S21.84 10.49 20.12 12.95L17.25 17.05L17.29 14.02L14.38 15.04L17.25 10.94C17.88 10.04 17.74 8.85 16.92 8.27S14.61 7.75 13.98 8.65L8.24 16.84L5.82 19.42Z',
    ),
  ],
  'cat-claw-bar': () => [
    path('M2.5 17L13.5 6C15.5 4 17.5 4 19.5 6L21.5 13L17.5 9.5L17.5 15L14.5 9.5C14 8.8 13.5 8.8 13 9.3L5.5 20Z'),
  ],
  'demolition-hammer': (p) => [
    rect(8.5, 2.5, 7, 11, R(2, p, 3.5)),
    path('M8.5 4.5L5 4.5C3 4.5 3 8.5 5 8.5L8.5 8.5M15.5 4.5L19 4.5C21 4.5 21 8.5 19 8.5L15.5 8.5'),
    rect(10, 13.5, 4, 2.5, R(0.5, p, 1.25)),
    poly(
      [
        [11, 16],
        [13, 16],
        [13, 18],
        [12, 20],
        [11, 18],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
    path('M2.5 20L21.5 20M12 20L10 21.5M12 20L14.5 21.5'),
  ],
  'rotary-hammer-drill': (p) => [
    rect(9, 5, 11.5, 7, R(2, p, 3.5)),
    rect(6, 6.5, 3, 4, R(0.5, p, 1.5)),
    path('M2.5 8.5L6 8.5'),
    poly(
      [
        [14, 12],
        [18.5, 12],
        [20, 19.5],
        [15.5, 19.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10.5 12L10.5 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'chalk-line': P(5, ['rattle'], rattle([2, 3, 4], [12, 14.25], 0.8)),
  'builder-square': P(5, ['swing'], swing(ALL, [3.5, 20.5], 5)),
  'laser-level': P(6, ['pop'], pop([2, 3, 4, 5], [14.75, 9.75], 0.1)),
  'optical-level': P(7, ['swing'], swing([0, 1, 2], [11, 10.5], 5)),
  'total-station': P(5, ['swing'], swing(1, [12, 6.5], 8)),
  'survey-prism': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'wrecking-bar': P(1, ['swing'], swing(ALL, [2.55, 19.42], 6)),
  'cat-claw-bar': P(1, ['swing'], swing(ALL, [2.5, 20], 6)),
  'demolition-hammer': P(5, ['rattle'], rattle([0, 1, 2, 3], [12, 11.06], 1)),
  'rotary-hammer-drill': P(5, ['rattle'], rattle(ALL, [11.5, 12.25], 0.8)),
}
