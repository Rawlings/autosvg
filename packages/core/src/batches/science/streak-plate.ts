// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'streak-plate': 'science',
  'hand-lens': 'science',
  'brunton-compass': 'science',
  clinometer: 'science',
  'field-map': 'science',
  'topographic-contour': 'science',
  'survey-total-station': 'science',
  theodolite: 'science',
  'survey-level': 'science',
  'ranging-pole': 'science',
}

export const recipes: Record<string, Recipe> = {
  'streak-plate': (p) => [
    rect(3, 4, 18, 16.5, R(2.5, p, 8.25)),
    poly(
      [
        [12, 7],
        [15.5, 6.5],
        [18, 9],
        [16.5, 12.5],
        [13, 12],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M13.15 11.84L10 15.5L9 13.5L6 17'),
  ],
  'hand-lens': (p) => [
    round(9, 9, 6.5, p),
    round(9, 9, 3.5, p),
    path('M14.57 12.35L19.7 16.4C21 17.4 21.1 19.2 20 20.3S17.1 21.3 16.1 20L11.69 14.92'),
    dot(17.5, 18),
  ],
  'brunton-compass': (p) => [
    rect(4.5, 10, 15, 11.5, R(3, p, 5.75)),
    round(12, 16, 4, p),
    path('M14.2 13.55L13 16.7L9.8 17.95L11 14.8Z'),
    pline(
      [
        [6.55, 10.15],
        [5.5, 2.5],
        [18.5, 2.5],
        [17.45, 10.15],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M12 4.5L12 7.5'),
  ],
  clinometer: (p) => [
    path('M3 4.5L21 4.5C21 10 17 14.5 12 14.5S3 10 3 4.5Z'),
    dot(12, 7),
    path('M11.65 6.65L15.5 17'),
    round(16, 18.5, 1.5, p),
    path('M12 14.5L12 12'),
    path('M5.29 11.17L7.5 9.5'),
  ],
  'field-map': (p) => [
    poly(
      [
        [3, 6],
        [9, 3.5],
        [15, 6],
        [21, 3.5],
        [21, 18],
        [15, 20.5],
        [9, 18],
        [3, 20.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M9 3.5L9 18'),
    path('M15 6L15 20.5'),
    path('M3 14.5C5 11.5 7 11 9 12.5S13 15 15 12.5S19 9 21 10'),
  ],
  'topographic-contour': () => [
    path(
      'M10 3C14 2.5 15 5.5 17.5 6.5S21.5 9 21 13S18 16 16.5 18.5S12.5 21.5 9.5 20.5S3 16.5 3 12.5S4 9 5.5 6.5S7 3.4 10 3Z',
    ),
    path(
      'M10.5 7C13 6.7 13.5 8.5 15 9.5S17 12 16 14S13.5 15.5 12.5 16.5S9.5 17.5 8.5 16S6.7 13.5 7 11.5S8 7.3 10.5 7Z',
    ),
    path('M11 10.5C12.5 10.2 13.5 11 13.5 12S12.5 14 11.3 14S9.5 13.2 9.7 12.2S10 10.7 11 10.5Z'),
  ],
  'survey-total-station': (p) => [
    pline(
      [
        [9, 5],
        [9, 2.5],
        [15, 2.5],
        [15, 5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    rect(7, 5, 10, 12, R(2, p, 5)),
    round(12, 9.5, 2.5, p),
    path('M10 14.2L14 14.2'),
    path('M9 17L6 21.5'),
    path('M15 17L18 21.5'),
  ],
  theodolite: (p) => [
    poly(
      [
        [3.63, 7.16],
        [19.08, 3.01],
        [20.37, 7.84],
        [4.92, 11.99],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [7, 11.4],
        [7, 15],
        [17, 15],
        [17, 8.8],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    dot(12, 7.5),
    path('M12 15L12 18'),
    path('M12 16L7 21.5'),
    path('M12 16L17 21.5'),
  ],
  'survey-level': (p) => [
    rect(6, 5, 12, 5, R(1.5, p, 2.5)),
    rect(18, 4, 3, 7, R(1, p, 1.5)),
    path('M6 7.5L3.5 7.5'),
    path('M12 10L12 14'),
    path('M12 14L7 20.5'),
    path('M12 14L17 20.5'),
  ],
  'ranging-pole': (p) => [
    rect(10, 2.5, 4, 16, R(1, p, 2)),
    path('M10 6.5L14 6.5'),
    path('M10 10.5L14 10.5'),
    path('M10 14.5L14 14.5'),
    path('M10 6.5L13.71 2.79'),
    path('M10 14.5L14 10.5'),
    path('M12 18.5L12 21.5'),
    path('M7 21.5L17 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'streak-plate': P(3, ['rattle'], rattle([1, 2], [11.91, 17], 1)),
  'hand-lens': P(4, ['swing'], swing(ALL, [18, 18], 8)),
  'brunton-compass': P(5, ['lift'], lift([3, 4], [12, 10.15], 1)),
  clinometer: P(6, ['swing'], swing([2, 3], [12, 7], 14)),
  'field-map': P(4, ['pop'], pop(3, [12, 12.06], 0.1)),
  'topographic-contour': P(3, ['pop'], pop(2, [11.58, 12.22], 0.2)),
  'survey-total-station': P(6, ['rattle'], rattle([0, 1, 2, 3], [12, 17], 0.8)),
  theodolite: P(6, ['swing'], swing([0, 2], [12, 7.5], 10)),
  'survey-level': P(6, ['rattle'], rattle([0, 1, 2], [12.25, 11], 0.8)),
  'ranging-pole': P(8, ['press'], press([0, 1, 2, 3, 4, 5, 6], [12, 21.5], 1)),
}
