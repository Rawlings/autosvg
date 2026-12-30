// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'walking-boot': 'medical',
  'knee-brace': 'medical',
  'back-brace': 'medical',
  'ankle-brace': 'medical',
  'elbow-brace': 'medical',
  'traction-pulley': 'medical',
  'bone-drill': 'medical',
  'bone-saw': 'medical',
  'surgical-mallet': 'medical',
  'fractured-bone': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'walking-boot': () => [
    path('M4.5 2.5L12.5 2.5L12.5 13.5L17.5 15.5C19.5 16.5 20 18 20 20C20 21 19.5 21.5 18.5 21.5L4.5 21.5Z'),
    path('M4.5 18.5L19.86 18.5'),
    path('M4.5 7L12.5 7'),
    path('M4.5 12L12.5 12'),
    path('M10.5 15.5L12.5 18.5'),
  ],
  'knee-brace': (p) => [
    path('M8 2.5L8 6'),
    path('M16 2.5L16 6'),
    rect(6, 6, 12, 3.5, R(1, p, 1.75)),
    rect(6, 14.5, 12, 3.5, R(1, p, 1.75)),
    round(12, 12, 2.5, p),
    path('M8 18L8 21.5'),
    path('M16 18L16 21.5'),
  ],
  'back-brace': (p) => [
    path('M6.5 2.5C6.5 5.5 8 7.5 8 10.5M17.5 2.5C17.5 5.5 16 7.5 16 10.5'),
    rect(4.5, 10.5, 15, 7.5, R(2, p, 3.75)),
    path('M9 10.5L9 18'),
    path('M15 10.5L15 18'),
    path('M8 18C7.5 19.5 6.5 20.5 6.5 21.5M16 18C16.5 19.5 17.5 20.5 17.5 21.5'),
  ],
  'ankle-brace': () => [
    path('M5 2.5L13 2.5L13 13.5L18 16.5C20 18 19.5 21.5 17 21.5L8 21.5C5.5 21.5 5 19.5 5 18Z'),
    path('M5 8L13 13.5'),
    path('M13 8L5 13.5'),
    path('M9 15L9 21.5'),
  ],
  'elbow-brace': (p) => [
    rect(3.5, 2.5, 8, 8, R(2, p, 4)),
    path('M3.5 6.5L11.5 6.5'),
    path('M7.5 10.5L7.5 13.5'),
    round(7.5, 16.5, 3, p),
    path('M10.5 16.5L13.5 16.5'),
    rect(13.5, 12.5, 8, 8, R(2, p, 4)),
    path('M17.5 12.5L17.5 20.5'),
  ],
  'traction-pulley': (p) => [
    path('M2.5 3L21.5 3'),
    path('M8 3L8 6'),
    round(8, 9.5, 3.5, p),
    dot(8, 9.5),
    path('M4.5 9.5L4.5 15'),
    rect(2.5, 15, 4, 6, R(1, p, 2)),
    path('M11.5 9.5L16.5 17L21.5 17'),
  ],
  'bone-drill': () => [
    path(
      'M4.5 5.5L14.5 5.5C16 5.5 17 6.5 17 8S16 10.5 14.5 10.5L12.5 10.5L11.5 18.5L6.5 18.5L7.5 10.5L4.5 10.5C3.5 10.5 3 10 3 9L3 7C3 6 3.5 5.5 4.5 5.5Z',
    ),
    path('M17 8L21.5 8'),
    path('M9 13L10.5 13'),
  ],
  'bone-saw': () => [
    path('M3 13L3 7L15.5 7'),
    path('M3 13L5 15.5L7 13L9 15.5L11 13L13 15.5L15.5 13'),
    path('M15.5 5L18 5C19.5 5 20.7 6.2 20.5 7.7L19 17.5C18.7 19.5 15.5 19.5 15.5 17.5Z'),
  ],
  'surgical-mallet': (p) => [
    poly(
      [
        [13.23, 1.78],
        [21.72, 10.27],
        [16.77, 15.22],
        [8.28, 6.73],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M12.5 11L4 19.5'),
    path('M3 18.5L6 21.5'),
  ],
  'fractured-bone': () => [
    path('M11.5 8.8L9.8 7C9 6 9.8 3.5 7.6 3.5S5 4.7 5 6.2C3.2 6.2 2.7 7.7 3.2 9S6.2 10 7 10.8L9.5 13.3L9 10.3Z'),
    path(
      'M12.5 15.2L14.2 17C15 18 14.2 20.5 16.4 20.5S19 19.3 19 17.8C20.8 17.8 21.3 16.3 20.8 15S17.8 14 17 13.2L14.5 10.7L15 13.7Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'walking-boot': P(5, ['rattle'], rattle(ALL, [12.25, 12], 0.8)),
  'knee-brace': P(7, ['beat'], pop(4, [12, 12], 0.15)),
  'back-brace': P(5, ['press'], pop([1, 2, 3], [12, 14.25], 0.08)),
  'ankle-brace': P(4, ['step'], swing(ALL, [9, 21], 6)),
  'elbow-brace': P(7, ['nod'], swing([0, 1, 2], [7.5, 16.5], 8)),
  'traction-pulley': P(7, ['press'], lift([4, 5], [4.5, 15.25], 1.5)),
  'bone-drill': P(3, ['whir'], rattle(ALL, [12.25, 12], 0.8)),
  'bone-saw': P(3, ['saw'], rattle(ALL, [11.76, 12], 1)),
  'surgical-mallet': P(3, ['strike'], swing(ALL, [4, 20], 15)),
  'fractured-bone': P(2, ['shake'], rattle([0, 1], [12, 12], 0.8)),
}
