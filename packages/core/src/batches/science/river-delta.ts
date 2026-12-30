// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, stagger } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'river-delta': 'science',
  'volcano-cross-section': 'science',
  'cinder-cone': 'science',
  'shield-volcano': 'science',
  'pumice-stone': 'science',
  'granite-block': 'science',
  'slate-slab': 'science',
  'marble-block': 'science',
}

export const recipes: Record<string, Recipe> = {
  'river-delta': () => [
    path('M12 2.5C9.5 5 14.5 7 12 10.5S6 13 5 17.5'),
    path('M12 10.5C11.5 13 12.5 15 12 17.5'),
    path('M12 10.5C13 13 18 13.5 19 17.5'),
    path('M8.2 13.5C9 14.7 9.2 16 8.5 17.5'),
    path('M15.74 13.59C15 14.7 14.8 16 15.5 17.5'),
    path('M2.5 20.5C4.1 19.3 5.7 19.3 7.3 20.5S10.5 21.7 12 20.5S15.2 19.3 16.7 20.5S19.9 21.7 21.5 20.5'),
  ],
  'volcano-cross-section': (p) => [
    pline(
      [
        [2.5, 21.5],
        [9, 7.5],
        [15, 7.5],
        [21.5, 21.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M2.5 21.5L21.5 21.5'),
    path('M12 7.5L12 15.5'),
    round(12, 18, 2.5, p),
    path('M12 13L15 10.5'),
    path('M12 4.5C11 4 13 3.5 12 3'),
  ],
  'cinder-cone': () => [path('M3 20.5L9 8.5C9.5 11 14.5 11 15 8.5L21 20.5Z'), dot(12, 4), dot(7.5, 5), dot(16.5, 5)],
  'shield-volcano': () => [
    path('M2.5 19C7.5 18.5 8.5 13.5 10.5 13C11.2 14 12.8 14 13.5 13C15.5 13.5 16.5 18.5 21.5 19Z'),
    path('M10.5 10C9.5 8.5 11.5 7.5 10.5 6'),
    path('M14 10C13 8.5 15 7.5 14 6'),
  ],
  'pumice-stone': (p) => [
    path(
      'M6 6.5C7 4.5 9.5 5.5 11 4S16 3 17 5S21 7 21 9.5S20 12 21 14S19.5 18.5 17.5 18.5S15.5 21 12.5 20.5S9 19.5 7 20S2.5 18 3.5 15.5S2 12.5 2.5 10.5S5 8.5 6 6.5Z',
    ),
    round(9, 10, 1.5, p),
    round(15.5, 9, 1, p),
    round(13.5, 14.5, 2, p),
    dot(8, 15),
    dot(17.5, 13),
  ],
  'granite-block': (p) => [
    poly(
      [
        [3, 10],
        [7.5, 4.5],
        [17, 3.5],
        [21.5, 9],
        [19.5, 18.5],
        [10, 20.5],
        [3.5, 17],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 9L9.5 10.5'),
    path('M16 8L14.5 9.5'),
    path('M12.5 14L12.5 16'),
    path('M6.5 14.5L8.5 14'),
    path('M16 15L17.5 14.5'),
  ],
  'slate-slab': (p) => [
    poly(
      [
        [2.5, 9],
        [9, 5],
        [21.5, 7],
        [15, 11],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    pline(
      [
        [2.5, 9],
        [2.5, 12],
        [15, 14],
        [21.5, 10],
        [21.5, 7],
      ],
      [0, 0.8, 0.8, 0.8, 0],
      p,
    ),
    pline(
      [
        [2.5, 15],
        [15, 17],
        [21.5, 13],
      ],
      [0, 0.8, 0],
      p,
    ),
    pline(
      [
        [2.5, 18],
        [15, 20],
        [21.5, 16],
      ],
      [0, 0.8, 0],
      p,
    ),
    path('M15 11L15 14'),
  ],
  'marble-block': (p) => [
    poly(
      [
        [3, 7.5],
        [12, 3],
        [21, 7.5],
        [21, 16.5],
        [12, 21],
        [3, 16.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M3.15 7.59L12 12L20.85 7.59'),
    path('M12 12L12 20.89'),
    path('M6 11.5C7 13 6.5 14.5 9 16'),
    path('M15 15C16.5 14 16.5 12 18.5 11.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'river-delta': P(6, ['lift'], ...stagger([1, 2, 3], { x: 0, y: 1 })),
  'volcano-cross-section': P(6, ['pop'], pop([2, 3, 4], [12.25, 20.5], 0.1), lift(5, [12, 3.75], 0.8)),
  'cinder-cone': P(4, ['lift'], lift([1, 2, 3], [12, 4.5], 1.2)),
  'shield-volcano': P(3, ['lift'], lift(1, [10.5, 8], 1), lift(2, [14, 8], 1.2)),
  'pumice-stone': P(6, ['rattle'], rattle(ALL, [11.83, 11.85], 0.8)),
  'granite-block': P(6, ['rattle'], rattle(ALL, [12.21, 20.42], 0.8)),
  'slate-slab': P(5, ['lift'], ...stagger([1, 2, 3], { x: 0, y: 0.8 })),
  'marble-block': P(5, ['rattle'], rattle(ALL, [12, 20.89], 0.8)),
}
