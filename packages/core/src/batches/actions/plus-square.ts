// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, ramp, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'plus-square': 'actions',
  'question-bubble': 'actions',
  'exclamation-mark': 'actions',
  'light-mode-toggle': 'actions',
  'dark-mode-moon': 'actions',
  'contrast-half': 'actions',
  'font-size-letters': 'actions',
  'italic-letter': 'actions',
  'underline-letter': 'actions',
  'strikethrough-letter': 'actions',
}

export const recipes: Record<string, Recipe> = {
  'plus-square': (p) => [rect(3.5, 3.5, 17, 17, R(3, p, 8.5)), path('M12 8v8M8 12h8')],
  'question-bubble': () => [
    path(
      'M12 3C17 3 21 6.6 21 11.5S17 20 12 20C10.8 20 9.6 19.8 8.6 19.4L3.5 21L5 16.5C3.7 15 3 13.4 3 11.5C3 6.6 7 3 12 3Z',
    ),
    path('M9.5 9C9.5 5.8 14.5 5.8 14.5 9C14.5 11 12 10.8 12 13'),
    dot(12, 16),
  ],
  'exclamation-mark': (p) => [rect(10.5, 3, 3.5, 12, R(1.75, p, 1.75)), round(12, 19.5, 2, p)],
  'light-mode-toggle': (p) => [
    round(12, 7.5, 2, p),
    path('M12 2.5L12 4M6 7.5L8 7.5M16 7.5L18 7.5M7.8 3.3L9 4.5M16.2 3.3L15 4.5'),
    rect(4, 14, 16, 7, R(3.5, p, 3.5)),
    round(16.5, 17.5, 1.5, p),
  ],
  'dark-mode-moon': () => [
    path(
      'M20 15.5C19 15.9 18 16.1 17 16.1C12 16.1 8.5 12.4 8.5 7.6C8.5 6.3 8.8 5 9.3 4C5.8 5.2 3.5 8.5 3.5 12.3C3.5 17.2 7.5 21 12.2 21C15.7 21 18.7 18.8 20 15.5Z',
    ),
    path('M17.5 4L17.5 9M15 6.5L20 6.5'),
  ],
  'contrast-half': (p) => [
    round(12, 12, 9, p),
    path('M12 3L12 21'),
    path('M12 8L20 8'),
    path('M12 12L21 12'),
    path('M12 16L20 16'),
  ],
  'font-size-letters': () => [
    path('M2.5 19L8 5L14 19'),
    path('M4.5 14L11.5 14'),
    path('M13.5 19L17.75 10.5L21.5 19'),
    path('M15.35 16L20.15 16'),
  ],
  'italic-letter': () => [path('M10 4L19 4'), path('M5 20L14 20'), path('M15 4L9 20')],
  'underline-letter': () => [path('M7 3.5L7 11.5C7 18 17 18 17 11.5L17 3.5'), path('M5 20.5L19 20.5')],
  'strikethrough-letter': () => [
    path(
      'M16.5 6.5C15.5 4.5 14 3.5 12 3.5C9.5 3.5 7.5 5 7.5 7.5C7.5 9.7 9.3 10.8 12 12S17 14.3 17 16.5C17 19 14.8 20.5 12 20.5C9.7 20.5 8 19.5 7 17.5',
    ),
    path('M4 12L20 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'plus-square': P(2, ['add'], pop(1, [12, 12], 0.2)),
  'question-bubble': P(3, ['ask'], swing([1, 2], [12, 11.55], 10)),
  'exclamation-mark': P(2, ['alert'], lift(0, [12.25, 9], 1)),
  'light-mode-toggle': withStates(
    P(4, ['switch', 'dark'], lift(3, [16.5, 17.5], -0.8), on(3, ramp(2, { x: -9, y: 0 }))),
    ['dark'],
  ),
  'dark-mode-moon': P(2, ['twinkle'], pop(1, [17.5, 6.5], 0.25)),
  'contrast-half': P(5, ['turn'], swing([0, 1, 2, 3, 4], [12, 12], 20)),
  'font-size-letters': P(4, ['grow'], pop([2, 3], [17.5, 19], 0.12)),
  'italic-letter': P(3, ['slant'], swing(ALL, [12, 12], 6)),
  'underline-letter': P(2, ['underline'], press(0, [12, 9.94], 0.8)),
  'strikethrough-letter': P(2, ['strike'], pop(1, [12, 12], 0.15)),
}
