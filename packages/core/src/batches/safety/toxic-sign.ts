// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'toxic-sign': 'safety',
  'magnetic-field-sign': 'safety',
  'hard-hat-sign': 'safety',
  'ear-protection-sign': 'safety',
  'no-smoking-sign': 'safety',
  'camera-surveillance-sign': 'safety',
  'neighborhood-watch-sign': 'safety',
  'life-ring-station': 'safety',
  'ice-warning-sign': 'safety',
  'deer-crossing-sign': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'toxic-sign': (p) => [
    poly(
      [
        [12, 2],
        [22, 12],
        [12, 22],
        [2, 12],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path(
      'M12 7C10 7 9 8.3 9 9.8C9 11 9.7 11.8 10.5 12L10.5 13.5L13.5 13.5L13.5 12C14.3 11.8 15 11 15 9.8C15 8.3 14 7 12 7Z',
    ),
    dot(11, 10),
    dot(13, 10),
    path('M9 15.5L15 17.5'),
    path('M15 15.5L9 17.5'),
  ],
  'magnetic-field-sign': (p) => [
    poly(
      [
        [12, 3],
        [22, 20],
        [2, 20],
      ],
      [2, 2, 2],
      p,
    ),
    path('M8.5 17L8.5 13.5C8.5 9 15.5 9 15.5 13.5L15.5 17L13.5 17L13.5 13.5C13.5 11.8 10.5 11.8 10.5 13.5L10.5 17Z'),
  ],
  'hard-hat-sign': (p) => [
    round(12, 12, 9.5, p),
    path('M7 15L7 13C7 7.5 17 7.5 17 13L17 15'),
    path('M5.5 15L18.5 15'),
    path('M12 8.8L12 11.5'),
  ],
  'ear-protection-sign': (p) => [
    round(12, 12, 9.5, p),
    path('M8 11.5C8 5.5 16 5.5 16 11.5'),
    rect(6.5, 11.5, 3, 5, R(1.5, p, 1.5)),
    rect(14.5, 11.5, 3, 5, R(1.5, p, 1.5)),
  ],
  'no-smoking-sign': (p) => [
    round(12, 12, 9.5, p),
    path('M5.3 5.3L18.7 18.7'),
    rect(5.5, 13, 13, 3, R(0.5, p, 1.5)),
    path('M16 10.5C16 9 13.5 9.5 13.5 7.5'),
    path('M15 13L15 16'),
  ],
  'camera-surveillance-sign': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    poly(
      [
        [6, 8],
        [15.5, 10.5],
        [14.5, 14.5],
        [5.5, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [15.28, 11.38],
        [17.5, 12],
        [16.8, 14.5],
        [14.68, 13.7],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M9 13L9 16.5L6 16.5'),
  ],
  'neighborhood-watch-sign': (p) => [
    rect(3, 2.5, 18, 15, R(2.5, p, 7.5)),
    path('M5.5 10C8.5 4.5 15.5 4.5 18.5 10C15.5 15.5 8.5 15.5 5.5 10Z'),
    round(12, 10, 1.5, p),
    path('M12 17.5L12 21.5'),
    path('M9 21.5L15 21.5'),
  ],
  'life-ring-station': (p) => [
    round(12, 9.5, 7, p),
    round(12, 9.5, 3, p),
    path('M7 4.5L9.88 7.38M17 4.5L14.12 7.38M7 14.5L9.88 11.62M17 14.5L14.12 11.62'),
    path('M12 16.5L12 21.5'),
    path('M8 21.5L16 21.5'),
  ],
  'ice-warning-sign': (p) => [
    poly(
      [
        [12, 3],
        [22, 20],
        [2, 20],
      ],
      [2, 2, 2],
      p,
    ),
    path('M12 9.5L12 16.5M9 11.25L15 14.75M15 11.25L9 14.75'),
  ],
  'deer-crossing-sign': (p) => [
    poly(
      [
        [12, 2],
        [22, 12],
        [12, 22],
        [2, 12],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M9.5 12L14.5 12L13.5 16.5L12 18L10.5 16.5Z'),
    path('M10.5 12C10.5 10 8 10.5 8 8M14 12C13.5 10 16 10.5 16 8M9.5 10.5L10.5 8M14.5 10.5L13.5 8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'toxic-sign': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'magnetic-field-sign': P(2, ['rattle'], swing(ALL, [12, 20], 5)),
  'hard-hat-sign': P(4, ['lift'], lift([1, 2, 3], [12, 11.9], 1)),
  'ear-protection-sign': P(4, ['press'], press([2, 3], [12, 14], 0.8)),
  'no-smoking-sign': P(5, ['rise'], lift(3, [14.75, 10.5], 1)),
  'camera-surveillance-sign': P(4, ['swing'], swing([1, 2], [9, 13], 10)),
  'neighborhood-watch-sign': P(
    5,
    ['blink'],
    press(1, [12, 10], 0.8),
    on(2, [12, 10], pulse(1, { t: 0.2, w: 0.6, x: 1 })),
  ),
  'life-ring-station': P(5, ['swing'], swing([0, 1, 2], [12, 2.5], 10)),
  'ice-warning-sign': P(2, ['rattle'], swing(ALL, [12, 20], 5)),
  'deer-crossing-sign': P(3, ['bounce'], lift([1, 2], [12, 18], 1)),
}
