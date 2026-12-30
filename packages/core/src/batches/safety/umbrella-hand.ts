// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'umbrella-hand': 'safety',
  'claim-form': 'safety',
  'policy-document': 'safety',
  'damage-camera': 'safety',
  'tow-hook': 'safety',
  'roadside-triangle': 'safety',
  'emergency-kit': 'safety',
  'dented-car': 'safety',
  shipwreck: 'safety',
  'lightning-strike-house': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'umbrella-hand': () => [
    path('M4.5 10.5C4.8 6 8 3 12 3S19.2 6 19.5 10.5Q17.6 9 15.75 10.5Q13.9 9 12 10.5Q10.1 9 8.25 10.5Q6.4 9 4.5 10.5Z'),
    path('M12 10.5L12 15'),
    path('M3 17L6 16.2C7.5 15.9 9 17 11 17L13 17C14.8 17 14.8 19.5 13 19.5L9 19.5'),
    path('M14 19.2L19 16.7C20.5 16.1 21.6 17.8 20.3 18.7C18.5 19.9 17.3 21.5 15 21.5L10 21.5C8 21.5 6 20.7 4 20.5'),
  ],
  'claim-form': (p) => [
    rect(5, 4.5, 14, 17, R(2, p, 7)),
    rect(9, 2.5, 6, 4, R(1.5, p, 2)),
    rect(8, 10, 2.5, 2.5, R(0.5, p, 1.25)),
    path('M13 11.25L16 11.25'),
    rect(8, 15.5, 2.5, 2.5, R(0.5, p, 1.25)),
    path('M13 16.75L16 16.75'),
  ],
  'policy-document': (p) => [
    path('M6 3L14.5 3L19 7.5L19 19C19 20.1 18.1 21 17 21L7 21C5.9 21 5 20.1 5 19L5 5C5 3.9 5.4 3 6 3Z'),
    pline(
      [
        [14, 3],
        [14, 8],
        [19, 8],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 11L15.5 12.3L15.5 14.3C15.5 16.3 14 17.7 12 18.5C10 17.7 8.5 16.3 8.5 14.3L8.5 12.3Z'),
  ],
  'damage-camera': (p) => [
    path(
      'M10 18L4.5 18C3.4 18 2.5 17.1 2.5 16L2.5 8.5C2.5 7.4 3.4 6.5 4.5 6.5L6 6.5L7.5 4L13.5 4L15 6.5L16.5 6.5C17.6 6.5 18.5 7.4 18.5 8.5L18.5 9.5',
    ),
    round(10.5, 12, 3, p),
    poly(
      [
        [17, 12.5],
        [22, 21],
        [12, 21],
      ],
      [1, 1, 1],
      p,
    ),
    path('M17 15.8L17 18.5'),
    dot(17, 19),
  ],
  'tow-hook': (p) => [
    round(12, 5, 2.5, p),
    path(
      'M10.5 7L10.5 11.5C8.5 13 6 14.5 6 17A5 5 0 0 0 11 21.5C14.8 21.5 18 19 18 15L14.5 15C14.5 17 13 18.2 11.3 18.2C10 18.2 9.1 17.4 9.1 16.4C9.1 14.2 13.5 13.4 13.5 10L13.5 7',
    ),
  ],
  'roadside-triangle': (p) => [
    poly(
      [
        [12, 2],
        [21, 17],
        [3, 17],
      ],
      [2, 2, 2],
      p,
    ),
    poly(
      [
        [12, 7],
        [16.5, 14],
        [7.5, 14],
      ],
      [1, 1, 1],
      p,
    ),
    path('M6.5 17L5 20'),
    path('M17.5 17L19 20'),
  ],
  'emergency-kit': (p) => [
    rect(3, 7, 18, 14, R(2.5, p, 7)),
    path('M8.5 7L8.5 5C8.5 3.9 9.4 3 10.5 3L13.5 3C14.6 3 15.5 3.9 15.5 5L15.5 7'),
    path('M12 10.5L12 17.5'),
    path('M8.5 14L15.5 14'),
  ],
  'dented-car': (p) => [
    path('M5 17L3 17L3 13L5.5 12L8 7.5L15 7.5L18 12.5L21 13L19.5 14.5L21 16L19.5 17'),
    round(7, 17, 2, p),
    round(16, 17, 2, p),
    path('M9 17L14 17'),
    path('M19 9.5L21.5 7.5'),
    path('M16.5 7L17.5 4'),
  ],
  shipwreck: (p) => [
    path('M5.5 17L3.5 9.5L19.5 14.5L18 17.5'),
    path('M10 11.5L12.5 3.5'),
    poly(
      [
        [12, 5],
        [17, 7.5],
        [11, 8.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M3 20.5Q5.25 18.5 7.5 20.5T12 20.5T16.5 20.5T21 20.5'),
  ],
  'lightning-strike-house': (p) => [
    pline(
      [
        [2.5, 14.5],
        [8, 9.5],
        [13.5, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [4.5, 12.7],
        [4.5, 21],
        [11.5, 21],
        [11.5, 12.7],
      ],
      [0, 1, 1, 0],
      p,
    ),
    poly(
      [
        [16.5, 2.5],
        [13.5, 9.5],
        [16.5, 9.5],
        [15.5, 15.5],
        [21, 7.5],
        [18, 7.5],
        [20, 2.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8 21L8 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'umbrella-hand': P(4, ['lift'], lift([0, 1], [12, 15], 1)),
  'claim-form': P(6, ['press'], press(ALL, [12, 21.5], 1)),
  'policy-document': P(3, ['pop'], pop(2, [12, 14.75], 0.15)),
  'damage-camera': P(5, ['pop'], pop([2, 3, 4], [21.25, 21], 0.12)),
  'tow-hook': P(2, ['swing'], swing([0, 1], [12, 2.5], 8)),
  'roadside-triangle': P(4, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'emergency-kit': P(4, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'dented-car': P(6, ['rattle'], rattle(ALL, [12.25, 19], 0.8)),
  shipwreck: P(4, ['rattle'], swing([0, 1, 2], [11.5, 10.5], 5)),
  'lightning-strike-house': P(4, ['rattle'], rattle(2, [17.15, 8.19], 1)),
}
