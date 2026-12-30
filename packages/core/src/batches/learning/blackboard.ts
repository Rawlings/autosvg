// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  blackboard: 'learning',
  whiteboard: 'learning',
  'school-desk': 'learning',
  lectern: 'learning',
  abacus: 'learning',
  protractor: 'learning',
  'compass-drafting': 'learning',
  pencil: 'learning',
}

export const recipes: Record<string, Recipe> = {
  blackboard: (p) => [
    rect(3, 4, 18, 13, R(2, p, 6.5)),
    path('M7 9L13 9'),
    path('M7 13L10 13'),
    path('M7 17L5 21'),
    path('M17 17L19 21'),
  ],
  whiteboard: (p) => [
    rect(3, 3, 18, 13, R(1.5, p, 6.5)),
    path('M7 11c2-4 3-4 4-2s2 2 5-2'),
    path('M12 16L12 19'),
    pline(
      [
        [7, 21],
        [12, 19],
        [17, 21],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'school-desk': (p) => [
    path('M3 6L21 6'),
    rect(6, 6, 12, 4, R(1, p, 2)),
    path('M5 6L5 18'),
    path('M19 6L19 18'),
    path('M10.5 8L13.5 8'),
  ],
  lectern: (p) => [
    poly(
      [
        [4, 5.5],
        [20, 3.5],
        [19, 8.5],
        [5, 9.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6.99 9.36L9 20.5'),
    path('M16.97 8.64L15 20.5'),
    path('M6 20.5L18 20.5'),
  ],
  abacus: (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path('M3 7.5H6M12 7.5H21M3 12H12M18 12H21M3 16.5H6M12 16.5H21'),
    path('M6 7.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0zM9 7.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0z'),
    path('M12 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0zM15 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0z'),
    path('M6 16.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0zM9 16.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0z'),
  ],
  protractor: () => [
    path('M3 17C3 12 7 8 12 8s9 4 9 9z'),
    path('M8.5 17C8.5 15 10.1 13.5 12 13.5S15.5 15 15.5 17'),
    path('M12 8L12 10.5'),
    path('M5.63 10.63L7.4 12.4'),
    path('M18.38 10.63L16.6 12.4'),
  ],
  'compass-drafting': (p) => [
    round(12, 7, 2, p),
    path('M11 8.7L6 21'),
    path('M13 8.7L18 21'),
    path('M7.6 17C10.4 18.6 13.6 18.6 16.4 17'),
    path('M12 5L12 3.5'),
  ],
  pencil: (p) => [
    poly(
      [
        [4, 20],
        [5, 15],
        [16, 4],
        [20, 8],
        [9, 19],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M13.5 6.5L17.5 10.5'),
    path('M5 15L9 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  blackboard: P(5, ['stagger'], ...stagger([1, 2], { x: 2, y: 0 })),
  whiteboard: P(4, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'school-desk': P(5, ['press'], press([0, 1, 2, 3, 4], [12, 18], 0.8)),
  lectern: P(4, ['press'], press(0, [12, 6.55], 0.8)),
  abacus: P(5, ['stagger'], ...stagger([2, 3, 4], { x: 1, y: 0 })),
  protractor: P(5, ['swing'], swing(ALL, [12, 17], 8)),
  'compass-drafting': P(5, ['swing'], swing(ALL, [12, 3.5], 8)),
  pencil: P(3, ['lift'], lift(ALL, [11.93, 12.07], 1.5)),
}
