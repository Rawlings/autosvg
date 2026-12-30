// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pegboard-dexterity': 'health',
  'shoulder-wheel': 'health',
  'pedal-exerciser': 'health',
  'inversion-table': 'health',
  'traction-table': 'health',
  'finger-exerciser': 'health',
  'ankle-rocker': 'health',
  'pulley-handle': 'health',
  'slant-board': 'health',
  'stretching-strap': 'health',
}

export const recipes: Record<string, Recipe> = {
  'pegboard-dexterity': (p) => [
    rect(3, 9.5, 18, 12, R(2, p, 6)),
    dot(7, 13.5),
    dot(11.5, 13.5),
    dot(7, 17.5),
    dot(11.5, 17.5),
    rect(14.5, 2.5, 3.5, 12, R(1.75, p, 1.75)),
  ],
  'shoulder-wheel': (p) => [
    rect(2.5, 2.5, 3.5, 19, R(1, p, 1.75)),
    round(13.5, 12, 8, p),
    round(13.5, 12, 1.5, p),
    path('M6 12L12 12M14.8 12L21.5 12M13.5 4L13.5 10.5M13.5 13.3L13.5 20'),
    round(19, 6.5, 2, p),
  ],
  'pedal-exerciser': (p) => [
    round(12, 10.5, 4.5, p),
    path('M12 10.5L16.8 6.5M12 10.5L7.2 15'),
    rect(15, 4, 5.5, 2.5, R(1, p, 1.25)),
    rect(3.5, 15, 5.5, 2.5, R(1, p, 1.25)),
    path('M9.5 14.24L7.5 20L16.5 20L14.5 14.24'),
  ],
  'inversion-table': (p) => [
    path('M3 21.5L6 3H18L21 21.5'),
    path('M9.5 3L12 9.5L14.5 3'),
    path('M12 9.5L12 15.5'),
    path('M7 17L12 12L17 17'),
    round(12, 18, 2.5, p),
  ],
  'traction-table': (p) => [
    path('M2.5 11.5L16.5 11.5'),
    path('M4 11.5L4 18.5M14 11.5L14 18.5'),
    round(5, 7.5, 2, p),
    path('M6.78 8.8L14.5 8.8'),
    path('M14.5 8.8L18.5 8.8C19.5 8.8 20 9.5 20 10.5L20 13.5'),
    rect(18, 13.5, 3.5, 4.5, R(1, p, 1.75)),
  ],
  'finger-exerciser': (p) => [
    rect(3.5, 13, 17, 8.5, R(3.5, p, 4.25)),
    round(7, 7.5, 2, p),
    round(12, 5, 2, p),
    round(17, 7.5, 2, p),
    path('M7 9.5L7 13M12 6.8L12 13M17 9.3L17 13'),
    path('M8 17.2L16 17.2'),
  ],
  'ankle-rocker': () => [
    path('M7 2.5V8.5C7 10.5 5 11.5 5 13.5C5 14.5 6 15 7 15H18.5C20.5 15 20 12.5 18 12L13.5 10.5V2.5'),
    path('M2.5 16L21.5 16'),
    path('M5 16C6.5 23 17.5 23 19 16'),
  ],
  'pulley-handle': (p) => [
    round(12, 5.5, 3, p),
    path('M12 2.5L12 5.5'),
    path('M15 5.5V9C15 10.5 12 10 12 12'),
    path('M12 12L5.5 18M12 12L18.5 18'),
    rect(4, 18, 16, 3.5, R(1.75, p, 1.75)),
  ],
  'slant-board': (p) => [
    poly(
      [
        [0.5, 21],
        [19.5, 21],
        [19.5, 11],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
    path(
      'M6 2.5L6 11C6 12.5 4.5 13.3 4.3 14.8C4.2 16.3 5.5 16.8 6.8 16.2L14.5 12.1C16.3 11 15.3 9.3 13.2 9.5L10.5 9.7L10.5 2.5',
    ),
  ],
  'stretching-strap': (p) => [
    path('M2.5 20L21.5 20'),
    round(5, 15.5, 2, p),
    path('M8 17.5L13.5 17.5L21 17.5'),
    path('M8 17.5L14 4.5'),
    path('M14 4.5C16.5 2 18.5 5 16 7L9.5 12.5'),
    path('M9.5 12.5L8 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pegboard-dexterity': P(6, ['drop'], lift(5, [16.25, 14.5], 1.2)),
  'shoulder-wheel': P(5, ['spin'], swing([3, 4], [13.5, 12], 30)),
  'pedal-exerciser': P(5, ['pedal'], swing([1, 2, 3], [12, 10.5], 12)),
  'inversion-table': P(5, ['sway'], swing([1, 2, 3, 4], [12, 3], 5)),
  'traction-table': P(6, ['pull'], lift(5, [19.75, 13.5], 1)),
  'finger-exerciser': P(6, ['squeeze'], press([1, 2, 3], [12, 9.5], 1)),
  'ankle-rocker': P(3, ['rock'], swing(ALL, [12, 19], 8)),
  'pulley-handle': P(5, ['pull'], lift([3, 4], [12, 12], 1.2)),
  'slant-board': P(2, ['rock'], swing(ALL, [11.9, 21], 4)),
  'stretching-strap': P(6, ['stretch'], swing([3, 4], [8, 17.5], 6)),
}
