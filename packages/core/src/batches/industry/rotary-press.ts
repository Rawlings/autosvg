// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, press, rattle, stagger, swing, wave } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rotary-press': 'industry',
  plotter: 'industry',
  'large-format-printer': 'industry',
  photocopier: 'industry',
  'label-printer': 'industry',
  'card-printer': 'industry',
  'pad-printer': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'rotary-press': (p) => [
    round(9, 7.5, 4.5, p),
    dot(9, 7.5),
    round(15, 16.5, 4.5, p),
    dot(15, 16.5),
    path('M2.5 12L21.5 12'),
  ],
  plotter: (p) => [
    rect(2.5, 3.5, 19, 6, R(1.5, p, 3)),
    path('M6 9.5L6 18L18 18L18 9.5'),
    path('M8.5 15C10.5 11 12.5 16 15.5 13'),
    path('M4 9.5L4 21M20 9.5L20 21'),
    dot(18.5, 6.5),
  ],
  'large-format-printer': (p) => [
    rect(2.5, 7, 19, 7, R(1.5, p, 3.5)),
    path('M5 7L5 3.5L19 3.5L19 7'),
    path('M6 14L6 21.5L18 21.5L18 14'),
    path('M8.5 19L11 16L13 18L14 17L15.5 19'),
    path('M16 10.5L18.5 10.5'),
  ],
  photocopier: (p) => [
    path('M3.67 8.25L17 3'),
    rect(3, 8, 18, 6, R(1.5, p, 3)),
    path('M5 14L5 21.5L19 21.5L19 14'),
    path('M5 17.5L19 17.5'),
    path('M6.5 11L12 11'),
    dot(17.5, 11),
  ],
  'label-printer': (p) => [
    rect(3, 10, 18, 11, R(2.5, p, 5.5)),
    path('M7 10V3h10v7'),
    path('M9.5 5.5L9.5 8M12 5.5L12 8M14.5 5.5L14.5 8'),
    path('M7 15L17 15'),
  ],
  'card-printer': (p) => [
    rect(2.5, 4, 12.5, 17, R(2, p, 6.25)),
    rect(6, 7.5, 5.5, 4, R(0.5, p, 2)),
    path('M15 10L21.5 10L21.5 18.5L15 18.5'),
    dot(18, 13),
    path('M17 16L19.5 16'),
  ],
  'pad-printer': (p) => [
    path('M4 3h10M9 3v4'),
    path('M5.5 7L12.5 7L12 10C11.7 11.8 10.5 13 9 14C7.5 13 6.3 11.8 6 10Z'),
    rect(5, 17.5, 8, 3, R(0.5, p, 1.5)),
    path('M14 3L19.5 3L19.5 21.5'),
    path('M2.5 21.5L21.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'rotary-press': P(5, ['roll'], rattle([0, 1], [9, 7.5], 0.8), rattle([2, 3], [15, 16.5], -0.8)),
  plotter: P(5, ['plot'], rattle(2, [12, 14], 1.2), on(4, [18.5, 6.5], wave(1, { n: 2, x: -2 }))),
  'large-format-printer': P(5, ['print'], ...stagger([2, 3], { x: 0, y: 1.2 }), rattle(0, [12, 10.5], 0.8)),
  photocopier: P(6, ['copy'], swing(0, [3.5, 8], 6), ...stagger([2, 3], { x: 0, y: 0.8 })),
  'label-printer': P(4, ['print'], lift([1, 2], [12, 6.5], 1.5), rattle(0, [12, 21], 0.8)),
  'card-printer': P(5, ['eject'], ...stagger([2, 3, 4], { x: 1.5, y: 0 })),
  'pad-printer': P(5, ['stamp'], lift([0, 1], [9, 8.5], -2), press(2, [9, 20.5], 0.8)),
}
