// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  femur: 'medical',
  'skull-profile': 'medical',
  'rib-cage': 'medical',
  pelvis: 'medical',
  vertebra: 'medical',
  'spinal-column': 'medical',
  'scoliosis-spine': 'medical',
}

export const recipes: Record<string, Recipe> = {
  femur: () => [
    path(
      'M8 2.5C10 2.5 11.5 3.7 11.7 5.7C12.5 6.5 13.5 6.5 14.2 5C15 3.2 18.5 3.7 18.5 6.2C18.5 8.2 15.5 8.7 15.5 11.5L15.5 16C15.5 17.5 17.5 18 17.5 19.5S15.7 22 14.3 20.9C13.6 20.4 12.4 20.4 11.7 20.9C10.3 22 8.5 21 8.5 19.5S10.5 17.5 10.5 16L10.5 12C10.5 9.5 9 8.5 7.5 9C5.8 9.5 4.5 8 4.5 6S6 2.5 8 2.5Z',
    ),
  ],
  'skull-profile': (p) => [
    path(
      'M12 2.5C17 2.5 21 6 21 11C21 14.5 19 16.5 16 17.5L16 19.5C16 20.5 15.5 21.5 14 21.5L7.5 21.5C6.5 21.5 5.5 20.5 5.5 19.5L5.5 15C3.5 15 2.5 14.5 3 13.5C3.4 12.7 4.5 12 4.5 11C4.5 6 7.5 2.5 12 2.5Z',
    ),
    round(9.5, 11, 2.5, p),
    path('M5.5 17L11.5 17'),
    path('M8.5 17L8.5 19'),
    dot(15.5, 12.5),
  ],
  'rib-cage': () => [
    path('M12 2.5L12 19'),
    path('M12 5.5C9 5 7 6.5 6.5 9M12 5.5C15 5 17 6.5 17.5 9'),
    path('M12 10C7 8.5 3 11 3.5 15.5M12 10C17 8.5 21 11 20.5 15.5'),
    path('M12 15C8.5 14 5.5 16.5 6 21M12 15C15.5 14 18.5 16.5 18 21'),
  ],
  pelvis: () => [
    path(
      'M7.5 3.5C4 3.5 2.5 6 3 9C3.5 11.5 5.5 12 6 14C5 16.5 5.5 19 8 20C9.5 20.5 10.5 20 11.5 19L12.5 19C13.5 20 14.5 20.5 16 20C18.5 19 19 16.5 18 14C18.5 12 20.5 11.5 21 9C21.5 6 20 3.5 16.5 3.5C14.5 3.5 13.5 5.5 12 5.5S9.5 3.5 7.5 3.5Z',
    ),
    path('M12 9C14.5 9 16 9.8 16 11.3S14 15 12 15S8 12.8 8 11.3S9.5 9 12 9Z'),
    dot(9, 17),
    dot(15, 17),
  ],
  vertebra: (p) => [
    path(
      'M12 2.5C16 2.5 18.5 4.5 18.5 7C18.5 8.5 17.5 10 16 10.5L21.5 12L21 15.5L16 14.5C14.5 15.5 13.5 17.5 13.2 21.5L10.8 21.5C10.5 17.5 9.5 15.5 8 14.5L3 15.5L2.5 12L8 10.5C6.5 10 5.5 8.5 5.5 7C5.5 4.5 8 2.5 12 2.5Z',
    ),
    round(12, 11.5, 2.5, p),
  ],
  'spinal-column': (p) => [
    rect(9.5, 2.5, 7, 2.5, R(1.25, p, 1.25)),
    rect(12, 7.5, 7, 2.5, R(1.25, p, 1.25)),
    rect(10.5, 12.5, 7, 2.5, R(1.25, p, 1.25)),
    rect(9, 17.5, 7, 3, R(1.25, p, 1.5)),
    path('M9.5 3.8L6 5'),
    path('M12 8.8L8.5 10'),
    path('M10.5 13.8L7 15'),
    path('M9 19L5.5 20.5'),
  ],
  'scoliosis-spine': (p) => [
    poly(
      [
        [8.86, 2.26],
        [14.66, 3.81],
        [14.01, 6.23],
        [8.21, 4.67],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [12.11, 6.55],
        [17.75, 8.6],
        [16.89, 10.95],
        [11.25, 8.9],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [8.78, 15.17],
        [13.97, 12.17],
        [15.22, 14.33],
        [10.03, 17.33],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [7.4, 18.77],
        [13.38, 18.24],
        [13.6, 20.73],
        [7.62, 21.26],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  femur: P(1, ['rattle'], rattle(ALL, [11.5, 11.93], 0.8)),
  'skull-profile': P(5, ['nod'], swing(ALL, [14, 18], 8)),
  'rib-cage': P(4, ['beat'], pop(ALL, [12, 11.75], 0.08)),
  pelvis: P(4, ['beat'], pop(ALL, [12, 11.85], 0.08)),
  vertebra: P(2, ['beat'], pop(1, [12, 11.5], 0.15)),
  'spinal-column': P(8, ['beat'], pop([0, 1, 2, 3], [14, 11.5], 0.08)),
  'scoliosis-spine': P(4, ['snake'], rattle(ALL, [12.48, 21.17], 0.8)),
}
