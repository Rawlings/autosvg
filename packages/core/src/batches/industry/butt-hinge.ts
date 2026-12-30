// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'butt-hinge': 'industry',
  'piano-hinge': 'industry',
  'turned-baluster': 'industry',
  'stair-stringer': 'industry',
  handrail: 'industry',
  'molding-profile': 'industry',
  'veneer-roll': 'industry',
  'wood-shaving': 'industry',
  'sawdust-pile': 'industry',
  'drawer-slide': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'butt-hinge': (p) => [
    path('M10 5L4.5 5A1.5 1.5 0 0 0 3 6.5L3 17.5A1.5 1.5 0 0 0 4.5 19L10 19'),
    path('M14 5L19.5 5A1.5 1.5 0 0 1 21 6.5L21 17.5A1.5 1.5 0 0 1 19.5 19L14 19'),
    rect(10, 3.5, 4, 17, R(1.5, p, 2)),
    path('M10 12L14 12'),
    dot(6.5, 8.5),
    dot(6.5, 15.5),
    dot(17.5, 8.5),
    dot(17.5, 15.5),
  ],
  'piano-hinge': (p) => [
    rect(10, 5, 4, 16.5, R(1, p, 2)),
    path('M10 9L14 9M10 13.5L14 13.5M10 17.5L14 17.5'),
    path('M12 5L12 2.5'),
    path('M10.5 2.5L13.5 2.5'),
    pline(
      [
        [10, 6],
        [5, 6],
        [5, 20.5],
        [10, 20.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [14, 6],
        [19, 6],
        [19, 20.5],
        [14, 20.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    dot(7.5, 9.5),
    dot(7.5, 17),
    dot(16.5, 9.5),
    dot(16.5, 17),
  ],
  'turned-baluster': (p) => [
    rect(8.5, 2.5, 7, 3.5, R(1, p, 1.75)),
    rect(8.5, 18, 7, 3.5, R(1, p, 1.75)),
    path(
      'M10.5 6C10.5 8.5 11.3 8.5 11.3 10C11.3 12 8.3 13 8.3 15.2C8.3 16.8 9.3 18 10.5 18M13.5 6C13.5 8.5 12.7 8.5 12.7 10C12.7 12 15.7 13 15.7 15.2C15.7 16.8 14.7 18 13.5 18',
    ),
  ],
  'stair-stringer': () => [path('M3 21L3 16.5L7.5 16.5L7.5 12L12 12L12 7.5L16.5 7.5L16.5 3L21 3L21 9L9 21Z')],
  handrail: (p) => [
    pline(
      [
        [3, 11],
        [15.5, 3.5],
        [21, 3.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6 9.2L6 17.5'),
    path('M17 3.5L17 10.5'),
    path('M3 21L3 17.5L9 17.5L9 14L15 14L15 10.5L21 10.5'),
  ],
  'molding-profile': () => [path('M4 3.5L20 3.5L20 7.5L18 7.5C18 12.5 11 11 11 16L11 17.5L8.5 17.5L8.5 20.5L4 20.5Z')],
  'veneer-roll': (p) => [
    path('M2.5 5.5C2.5 4.1 4.3 3 6.5 3S10.5 4.1 10.5 5.5S8.7 8 6.5 8S2.5 6.9 2.5 5.5Z'),
    path('M2.5 5.5L2.5 18.5C2.5 19.9 4.3 21 6.5 21S10.5 19.9 10.5 18.5L10.5 5.5'),
    dot(6.5, 5.5),
    pline(
      [
        [10.5, 7],
        [21.5, 7],
        [21.5, 18.5],
        [10.5, 18.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M13 11C15 9.2 17 12.8 19 11'),
    path('M13 15C15 13.2 17 16.8 19 15'),
  ],
  'wood-shaving': (p) => [
    path('M19 15.5L11 15.5A6.2 6.2 0 1 1 17.2 9.3A4.2 4.2 0 0 1 8.8 9.3A2 2 0 0 1 12.8 9.3'),
    rect(2.5, 15.5, 19, 5.5, R(1, p, 2.75)),
    path('M5.5 18.5C8.5 17 10.5 19.5 13.5 18.5S17.5 18 18.5 18.5'),
  ],
  'sawdust-pile': (p) => [
    path('M3 3.5L15 3.5L15 7.5L13.5 9L12 7.5L10.5 9L9 7.5L7.5 9L6 7.5L4.5 9L3 7.5Z'),
    rect(15, 2.5, 6, 7, R(2, p, 3)),
    path('M3 21C6 20.7 8 14 12 14S18 20.7 21 21Z'),
    dot(6.5, 12.5),
    dot(10, 11.5),
  ],
  'drawer-slide': (p) => [
    pline(
      [
        [16.5, 10],
        [16.5, 5.5],
        [2.5, 5.5],
        [2.5, 18.5],
        [16.5, 18.5],
        [16.5, 14],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    rect(8, 10, 13.5, 4, R(1, p, 2)),
    dot(7.5, 8),
    dot(10.5, 8),
    dot(13.5, 8),
    dot(5, 12),
    dot(19, 12),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'butt-hinge': P(8, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'piano-hinge': P(10, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'turned-baluster': P(3, ['press'], press(ALL, [12, 21.5], 1)),
  'stair-stringer': P(1, ['lift'], lift(ALL, [12, 21], 1)),
  handrail: P(4, ['pop'], pop(0, [12, 7.25], 0.1)),
  'molding-profile': P(1, ['lift'], lift(ALL, [12, 3.5], 1)),
  'veneer-roll': P(6, ['swing'], swing(ALL, [12, 12], 5)),
  'wood-shaving': P(3, ['swing'], swing(0, [11, 15.5], 6)),
  'sawdust-pile': P(5, ['stagger'], ...stagger([3, 4], { x: 0, y: 1 })),
  'drawer-slide': P(7, ['slide'], on([1, 6], pulse(1, { x: -1.5 }))),
}
