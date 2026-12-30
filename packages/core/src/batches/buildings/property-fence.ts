// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'property-fence': 'buildings',
  'iron-gate': 'buildings',
  driveway: 'buildings',
  'lockbox-keys': 'buildings',
  doorknob: 'buildings',
  'peephole-door': 'buildings',
  'mail-flag-box': 'buildings',
  'house-number-plate': 'buildings',
  'deck-railing': 'buildings',
  'garden-shed-door': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'property-fence': (p) => [
    poly(
      [
        [3, 6.5],
        [5, 4],
        [7, 6.5],
        [7, 20],
        [3, 20],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [10, 6.5],
        [12, 4],
        [14, 6.5],
        [14, 20],
        [10, 20],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [17, 6.5],
        [19, 4],
        [21, 6.5],
        [21, 20],
        [17, 20],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7 9.5L10 9.5'),
    path('M14 9.5L17 9.5'),
    path('M7 15.5L10 15.5'),
    path('M14 15.5L17 15.5'),
  ],
  'iron-gate': () => [
    path('M3 21.5L3 3.5'),
    path('M21 21.5L21 3.5'),
    path('M5.5 20L5.5 10C8 10 10 8 12 5.5C14 8 16 10 18.5 10L18.5 20'),
    path('M5.5 17L18.5 17'),
    path('M9.8 8L9.8 17'),
    path('M14.2 8L14.2 17'),
    dot(3, 3),
    dot(21, 3),
  ],
  driveway: (p) => [
    poly(
      [
        [6, 6.5],
        [12, 3],
        [18, 6.5],
        [18, 12],
        [6, 12],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [9, 12],
        [9, 8.5],
        [15, 8.5],
        [15, 12],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M8.5 12L3 21.5'),
    path('M15.5 12L21 21.5'),
    path('M12 15L12 16.5'),
    path('M12 19.5L12 21.5'),
  ],
  'lockbox-keys': (p) => [
    rect(4, 8, 16, 13.5, R(2.5, p, 6.75)),
    path('M8 8L8 6.5C8 1.2 16 1.2 16 6.5L16 8'),
    round(8.5, 13, 1, p),
    round(15.5, 13, 1, p),
    round(12, 13, 1, p),
    path('M9 17.5L15 17.5'),
  ],
  doorknob: (p) => [rect(6, 2.5, 12, 19, R(2, p, 6)), round(12, 9, 3, p), round(12, 16, 1, p), path('M12 17L12 18.8')],
  'peephole-door': (p) => [
    rect(5, 2.5, 14, 19, R(1.5, p, 7)),
    round(12, 8, 2.5, p),
    dot(12, 8),
    path('M14.5 14L16 14'),
    path('M3 21.5L21 21.5'),
  ],
  'mail-flag-box': (p) => [
    path('M3 16L3 10.5C3 8 5 6 7.5 6S12 8 12 10.5L12 16Z'),
    path('M7.5 6L17 6C19.5 6 21 8 21 10.5L21 16L12 16'),
    path('M16 11L16 2.65'),
    poly(
      [
        [16, 2.5],
        [20, 2.5],
        [20, 5],
        [16, 5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M10 16L10 21.5'),
    path('M14 16L14 21.5'),
  ],
  'house-number-plate': (p) => [
    rect(2.5, 6, 19, 12, R(2.5, p, 6)),
    path('M7 10.5L8.5 9.5L8.5 14.5'),
    path('M13 10.5C13.5 8.8 17 9 17 10.7C17 12 15 12.7 13 14.5L17 14.5'),
    dot(5, 12),
    dot(19, 12),
  ],
  'deck-railing': (p) => [
    path('M3 4.5L21 4.5'),
    path('M5 4.5L5 15.5'),
    path('M9.7 4.5L9.7 15.5'),
    path('M14.3 4.5L14.3 15.5'),
    path('M19 4.5L19 15.5'),
    rect(3, 15.5, 18, 4, R(1, p, 2)),
  ],
  'garden-shed-door': () => [
    path('M5 21L5 7L12 2.5L19 7L19 21Z'),
    path('M5 9.5L19 9.5'),
    path('M5 17.5L19 17.5'),
    path('M5 17.5L19 9.5'),
    dot(16, 14),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'property-fence': P(7, ['pop'], pop(ALL, [12, 20], 0.1)),
  'iron-gate': P(8, ['rattle'], rattle([2, 3, 4, 5], [12, 20], 0.8)),
  driveway: P(6, ['lift'], ...stagger([4, 5], { x: 0, y: 1 })),
  'lockbox-keys': P(6, ['rattle'], rattle(ALL, [12, 2.53], 0.8)),
  doorknob: P(4, ['swing'], swing(1, [12, 9], 15)),
  'peephole-door': P(5, ['pop'], pop([1, 2], [12, 8], 0.2)),
  'mail-flag-box': P(6, ['swing'], swing([2, 3], [16, 11], -15)),
  'house-number-plate': P(5, ['swing'], swing(ALL, [12, 6], 4)),
  'deck-railing': P(6, ['press'], press(ALL, [12, 19.5], 1)),
  'garden-shed-door': P(5, ['swing'], swing(ALL, [5, 21], 4)),
}
