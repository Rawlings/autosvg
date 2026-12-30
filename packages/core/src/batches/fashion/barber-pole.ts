// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'barber-pole': 'fashion',
  'face-sheet-mask': 'fashion',
  'massage-table': 'fashion',
  'spa-stones': 'fashion',
  'bath-towel': 'fashion',
  'cotton-swab': 'fashion',
  deodorant: 'fashion',
  'electric-toothbrush': 'fashion',
  'dental-floss': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'barber-pole': (p) => [
    rect(8, 6, 8, 12, 0),
    rect(7, 3, 10, 3, R(1.5, p, 1.5)),
    rect(7, 18, 10, 3, R(1.5, p, 1.5)),
    path('M8 12L16 8'),
    path('M8 16L16 12'),
  ],
  'face-sheet-mask': () => [
    path('M12 3c5 0 8 3 8 8 0 6-4 10-8 10S4 17 4 11c0-5 3-8 8-8z'),
    path('M7 10C8 8.5 10 8.5 11 10C10 11.5 8 11.5 7 10Z'),
    path('M13 10C14 8.5 16 8.5 17 10C16 11.5 14 11.5 13 10Z'),
    path('M9.5 16C11 14.5 13 14.5 14.5 16C13 17.5 11 17.5 9.5 16Z'),
    path('M4.15 12.98L6.5 13.5'),
    path('M19.85 12.98L17.5 13.5'),
  ],
  'massage-table': (p) => [
    rect(2.5, 11, 19, 3.5, R(1.75, p, 1.75)),
    path('M6 14.5L6 20'),
    path('M18 14.5L18 20'),
    path('M6 18L18 18'),
    round(6, 6, 2, p),
  ],
  'spa-stones': (p) => [
    rect(4, 14.5, 16, 5, R(2.5, p, 2.5)),
    rect(6.5, 9.5, 11, 5, R(2.5, p, 2.5)),
    rect(8.5, 4.5, 7, 5, R(2.5, p, 2.5)),
  ],
  'bath-towel': () => [
    path('M2.5 6L21.5 6'),
    path('M6.5 6L6.5 19.5C6.5 20.3 7.2 21 8 21L16 21C16.8 21 17.5 20.3 17.5 19.5L17.5 6'),
    path('M6.5 6C6.5 4 7.7 3 9.5 3L14.5 3C16.3 3 17.5 4 17.5 6'),
    path('M6.5 14.5L17.5 14.5M6.5 17.5L17.5 17.5'),
  ],
  'cotton-swab': (p) => [
    poly(
      [
        [7.06, 13.4],
        [10.6, 16.94],
        [4.94, 22.6],
        [1.4, 19.06],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    poly(
      [
        [19.06, 1.4],
        [22.6, 4.94],
        [16.94, 10.6],
        [13.4, 7.06],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M8.83 15.17L15.17 8.83'),
  ],
  deodorant: (p) => [
    path(
      'M4.5 11.5C4.5 8.5 6 7 8.5 7S12.5 8.5 12.5 11.5L12.5 19C12.5 20.1 11.6 21 10.5 21L6.5 21C5.4 21 4.5 20.1 4.5 19Z',
    ),
    rect(7, 3, 3, 4, R(0.75, p, 1.5)),
    path('M13 4.5L16 3'),
    path('M13.5 7.5L17 7.5'),
    dot(19, 5),
    path('M4.5 16.5L12.5 16.5'),
  ],
  'electric-toothbrush': (p) => [
    poly(
      [
        [10.23, 10.03],
        [14.47, 14.27],
        [6.34, 22.4],
        [2.1, 18.16],
      ],
      [3, 3, 3, 3],
      p,
    ),
    path('M12.35 12.15L14.83 9.67'),
    poly(
      [
        [19.07, 4.01],
        [21.19, 6.14],
        [16.24, 11.09],
        [14.12, 8.96],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M18.22 4.86L16.1 2.74M16.53 6.56L14.4 4.44M14.83 8.26L12.71 6.14'),
    path('M9.88 14.62L8.11 16.39'),
  ],
  'dental-floss': () => [
    path(
      'M12 6.5C10.5 6.5 9.5 4 7.2 4C5 4 4.5 6 4.5 8C4.5 10.5 6 11.8 6.5 14.5C7.1 17.5 7.3 21 9 21C10.8 21 10.2 16 12 16S13.2 21 15 21C16.7 21 16.9 17.5 17.5 14.5C18 11.8 19.5 10.5 19.5 8C19.5 6 19 4 16.8 4C14.5 4 13.5 6.5 12 6.5Z',
    ),
    path('M2 8.5C6 13 18 13 22 8.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'barber-pole': P(5, ['lift'], lift([3, 4], [12, 12], 1)),
  'face-sheet-mask': P(6, ['pop'], pop(ALL, [12, 12], 0.1)),
  'massage-table': P(5, ['press'], press(4, [6, 6], 1)),
  'spa-stones': P(3, ['lift'], lift(2, [12, 7], 1)),
  'bath-towel': P(4, ['swing'], swing([1, 3], [12, 6], 4)),
  'cotton-swab': P(3, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  deodorant: P(6, ['press'], press(1, [8.5, 7], 1)),
  'electric-toothbrush': P(5, ['rattle'], rattle(ALL, [11.96, 11.95], 0.8)),
  'dental-floss': P(2, ['swing'], swing(1, [12, 10.19], 8)),
}
