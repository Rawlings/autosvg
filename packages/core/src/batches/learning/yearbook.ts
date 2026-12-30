// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  yearbook: 'learning',
  'student-desk-chair': 'learning',
  'lecture-hall': 'learning',
  'interactive-whiteboard': 'learning',
  'overhead-projector': 'learning',
  'document-camera': 'learning',
  'anatomy-skeleton': 'learning',
  'skull-model': 'learning',
  'brain-model': 'learning',
  'heart-model': 'learning',
}

export const recipes: Record<string, Recipe> = {
  yearbook: (p) => [
    rect(4.5, 3, 15, 18, R(2, p, 7.5)),
    path('M8 3L8 21'),
    round(14, 9.5, 2, p),
    path('M10.5 16C10.5 14 12 13 13.75 13S17 14 17 16'),
  ],
  'student-desk-chair': (p) => [
    rect(3, 8.5, 10.5, 3, R(1, p, 1.5)),
    path('M5 11.5L5 20'),
    path('M11.5 11.5L11.5 20'),
    path('M21.5 4.5L21.5 20'),
    pline(
      [
        [21.5, 13.5],
        [16, 13.5],
        [16, 20],
      ],
      [0, 1.5, 0],
      p,
    ),
  ],
  'lecture-hall': (p) => [
    rect(5, 3, 14, 7, R(1.5, p, 3.5)),
    path('M3 16C5.5 13.5 8.5 13 12 13S18.5 13.5 21 16'),
    path('M3 21C5.5 18.5 8.5 18 12 18S18.5 18.5 21 21'),
  ],
  'interactive-whiteboard': (p) => [
    rect(3, 3.5, 18, 13, R(1.5, p, 6.5)),
    path('M7 12.5C8.5 8.5 10 6.5 11 8.5S13 10.5 14.5 8'),
    path('M16 12L19 15'),
    path('M8 16.5L6 21'),
    path('M16 16.5L18 21'),
  ],
  'overhead-projector': (p) => [
    rect(6.5, 13, 14, 8, R(1.5, p, 4)),
    pline(
      [
        [17, 13],
        [17, 5.5],
        [14, 5.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    rect(8, 3, 6, 5, R(1.5, p, 2.5)),
    path('M5 4.5L2.5 3.5'),
    path('M5 8L3 10'),
    path('M10.5 17L16.5 17'),
  ],
  'document-camera': (p) => [
    rect(3, 18, 18, 3, R(1, p, 1.5)),
    pline(
      [
        [18, 18],
        [18, 5],
        [12, 5],
      ],
      [0, 2.5, 0],
      p,
    ),
    rect(4, 2.5, 8, 5, R(1.5, p, 2.5)),
    round(8, 10, 2, p),
    poly(
      [
        [5, 18],
        [7, 14],
        [14.5, 14],
        [12.5, 18],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'anatomy-skeleton': (p) => [
    round(12, 6.5, 3.5, p),
    dot(10.5, 6.5),
    dot(13.5, 6.5),
    path('M12 10L12 18.5'),
    path('M7.5 13.5C10 11.5 14 11.5 16.5 13.5M7.5 17C10 15 14 15 16.5 17'),
    poly(
      [
        [9, 18.5],
        [15, 18.5],
        [13.5, 21.5],
        [10.5, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'skull-model': (p) => [
    path(
      'M12 3C17 3 20 6 20 10.5C20 13 18.8 14.5 17.5 15.2L17.5 18L6.5 18L6.5 15.2C5.2 14.5 4 13 4 10.5C4 6 7 3 12 3Z',
    ),
    round(9, 11, 2, p),
    round(15, 11, 2, p),
    path('M4.5 21L19.5 21'),
    path('M12 18L12 21'),
  ],
  'brain-model': () => [
    path(
      'M12 5C10 3 6.5 4 6.5 6.5C4 6.5 3 10 5 11.5C3.5 14 5.5 17 8 16.5C8.5 18.7 11 19 12 17.5C13 19 15.5 18.7 16 16.5C18.5 17 20.5 14 19 11.5C21 10 20 6.5 17.5 6.5C17.5 4 14 3 12 5Z',
    ),
    path('M12 5L12 17.5'),
    path('M7 21L17 21'),
    path('M12 17.5L12 21'),
  ],
  'heart-model': (p) => [
    path(
      'M12 16.5C8 14 4 11 4 7C4 4.5 6 3 8 3C9.8 3 11.2 4 12 5.5C12.8 4 14.2 3 16 3C18 3 20 4.5 20 7C20 11 16 14 12 16.5Z',
    ),
    pline(
      [
        [6, 9.5],
        [9.5, 9.5],
        [11, 7.5],
        [13, 11.5],
        [14.5, 9.5],
        [18, 9.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M7 21L17 21'),
    path('M12 16.5L12 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  yearbook: P(4, ['pop'], pop([2, 3], [13.75, 11.75], 0.1)),
  'student-desk-chair': P(5, ['press'], press([3, 4], [18.75, 12.25], 1)),
  'lecture-hall': P(3, ['wave'], pop(0, [12, 6.5], 0.08)),
  'interactive-whiteboard': P(5, ['rattle'], rattle(2, [17.5, 13.5], 0.8)),
  'overhead-projector': P(6, ['flash'], pop([3, 4], [8, 5.5], 0.2)),
  'document-camera': P(5, ['press'], press([2, 3], [8, 7.25], 1)),
  'anatomy-skeleton': P(6, ['swing'], swing(ALL, [12, 3], 5)),
  'skull-model': P(5, ['pop'], pop([1, 2], [12, 11], 0.2)),
  'brain-model': P(4, ['pulse'], pop([0, 1], [12, 11], 0.08)),
  'heart-model': P(4, ['pulse'], pop([0, 1], [12, 10], 0.1)),
}
