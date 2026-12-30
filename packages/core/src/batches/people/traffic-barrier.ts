// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'traffic-barrier': 'people',
  'speed-camera': 'people',
  'security-guard': 'people',
  'id-badge': 'people',
  keycard: 'people',
  keypad: 'people',
  'face-scan': 'people',
  'iris-scan': 'people',
  'padlock-combination': 'people',
}

export const recipes: Record<string, Recipe> = {
  'traffic-barrier': (p) => [
    rect(3, 5, 18, 6, R(1, p, 3)),
    path('M6 11L10 5'),
    path('M14 11L18 5'),
    path('M6 11L6 19'),
    path('M18 11L18 19'),
  ],
  'speed-camera': (p) => [
    rect(4, 3, 16, 11, R(2.5, p, 5.5)),
    round(9.5, 8.5, 3, p),
    rect(15, 6, 2.5, 2.5, R(0.5, p, 1.25)),
    path('M12 14L12 21'),
    path('M8 21L16 21'),
  ],
  'security-guard': (p) => [
    path('M8 7C8 4.5 10 3.5 12 3.5S16 4.5 16 7Z'),
    path('M8.5 7L8.5 8.5A3.5 3.5 0 0 0 15.5 8.5L15.5 7'),
    path('M4.5 20.5C4.5 16.5 7.5 14.5 12 14.5S19.5 16.5 19.5 20.5'),
    poly(
      [
        [12, 16.5],
        [14, 17.5],
        [12, 20.5],
        [10, 17.5],
      ],
      [0.3, 0.3, 0.3, 0.3],
      p,
    ),
  ],
  'id-badge': (p) => [
    rect(5, 6, 14, 15, R(2.5, p, 7)),
    pline(
      [
        [10, 3],
        [14, 3],
        [14, 6],
        [10, 6],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    round(12, 11.5, 2, p),
    path('M8.5 17.5C9 15.5 10.5 15 12 15S15 15.5 15.5 17.5'),
  ],
  keycard: (p) => [
    rect(3, 6, 18, 12, R(2.5, p, 6)),
    path('M3 10L21 10'),
    path('M6 14.5L11 14.5'),
    round(17, 14.5, 1, p),
  ],
  keypad: (p) => [
    rect(5, 3, 14, 18, R(2.5, p, 7)),
    dot(9, 8),
    dot(12, 8),
    dot(15, 8),
    dot(9, 12),
    dot(12, 12),
    dot(15, 12),
    path('M9 16.5L15 16.5'),
  ],
  'face-scan': (p) => [
    pline(
      [
        [3, 8],
        [3, 3],
        [8, 3],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [16, 3],
        [21, 3],
        [21, 8],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [21, 16],
        [21, 21],
        [16, 21],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [8, 21],
        [3, 21],
        [3, 16],
      ],
      [0, 2, 0],
      p,
    ),
    dot(9, 9.5),
    dot(15, 9.5),
    path('M8.5 15C10.5 17 13.5 17 15.5 15'),
  ],
  'iris-scan': (p) => [
    pline(
      [
        [3, 8],
        [3, 3],
        [8, 3],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [16, 3],
        [21, 3],
        [21, 8],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [21, 16],
        [21, 21],
        [16, 21],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [8, 21],
        [3, 21],
        [3, 16],
      ],
      [0, 2, 0],
      p,
    ),
    path('M6 12c3-5 9-5 12 0c-3 5-9 5-12 0z'),
    round(12, 12, 1.5, p),
  ],
  'padlock-combination': (p) => [
    path('M7.5 10L7.5 7C7.5 1 16.5 1 16.5 7L16.5 10'),
    rect(2.5, 10, 19, 11.5, R(2.5, p, 5.75)),
    rect(5, 13, 3, 5.5, R(1.5, p, 1.5)),
    rect(10.5, 13, 3, 5.5, R(1.5, p, 1.5)),
    rect(16, 13, 3, 5.5, R(1.5, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'traffic-barrier': P(5, ['rattle'], rattle(ALL, [12, 19], 0.8)),
  'speed-camera': P(5, ['flash'], pop(2, [16.25, 7.25], 0.3)),
  'security-guard': P(4, ['nod'], lift([0, 1], [12, 12], 1)),
  'id-badge': P(4, ['jingle'], swing(ALL, [12, 3], 5)),
  keycard: P(4, ['swipe'], lift(ALL, [12, 12], 1.5)),
  keypad: P(8, ['press'], ...stagger([1, 4], { x: 0, y: 1 })),
  'face-scan': P(7, ['scan'], pop([0, 1, 2, 3], [12, 12], 0.08)),
  'iris-scan': P(6, ['scan'], pop([0, 1, 2, 3], [12, 12], 0.08)),
  'padlock-combination': P(5, ['click'], lift(0, [12, 6.25], 1)),
}
