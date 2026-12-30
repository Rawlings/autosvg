// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'animal-cell': 'science',
  'plant-cell': 'science',
  'cell-division': 'science',
  chromosome: 'science',
  'rna-strand': 'science',
  antibody: 'science',
  'virus-phage': 'science',
}

export const recipes: Record<string, Recipe> = {
  'animal-cell': (p) => [
    path('M12 3C17.5 2.5 21.5 7 21 12C20.5 17.5 16 21.5 10.5 21C5 20.5 2.5 16 3 11.5C3.5 6 7 3.5 12 3Z'),
    round(13.5, 11, 3.5, p),
    dot(13.5, 11),
    round(8, 15.5, 1.5, p),
    dot(8, 8),
    dot(15, 17),
  ],
  'plant-cell': (p) => [
    rect(3, 3, 18, 18, R(4, p, 9)),
    rect(5.5, 5.5, 13, 13, R(2.5, p, 6.5)),
    round(14.5, 9.5, 1.5, p),
    path('M8 12.5C8 11 9.5 10.5 10.5 11S13 11.5 13 13.2S12 15.5 10.5 15.5S8 15 8 14Z'),
  ],
  'cell-division': () => [
    path(
      'M12 9.5C11 7 9.5 5.5 7.5 5.5C4.5 5.5 2.5 8.5 2.5 12S4.5 18.5 7.5 18.5C9.5 18.5 11 17 12 14.5C13 17 14.5 18.5 16.5 18.5C19.5 18.5 21.5 15.5 21.5 12S19.5 5.5 16.5 5.5C14.5 5.5 13 7 12 9.5Z',
    ),
    path('M7.5 10L7.5 14'),
    path('M16.5 10L16.5 14'),
  ],
  chromosome: () => [
    path(
      'M7 3C9 2.5 9.4 4.5 10.2 6.3C11 8 11.5 9.5 12 10.5C12.5 9.5 13 8 13.8 6.3C14.6 4.5 15 2.5 17 3C19.5 3.8 18.5 6.5 16.5 9.5C15.6 10.8 15 11.3 14.5 12C15 12.7 15.6 13.2 16.5 14.5C18.5 17.5 19.5 20.2 17 21C15 21.5 14.6 19.5 13.8 17.7C13 16 12.5 14.5 12 13.5C11.5 14.5 11 16 10.2 17.7C9.4 19.5 9 21.5 7 21C4.5 20.2 5.5 17.5 7.5 14.5C8.4 13.2 9 12.7 9.5 12C9 11.3 8.4 10.8 7.5 9.5C5.5 6.5 4.5 3.8 7 3Z',
    ),
  ],
  'rna-strand': () => [
    path('M9 2.5C9 5.5 5 6 5 9.5S10 13 10 16S7 19.5 7 21.5'),
    path('M7.9 5L18 5'),
    path('M5 9.5L18 9.5'),
    path('M8.8 13.8L18 13.8'),
    path('M9.5 18L18 18'),
  ],
  antibody: () => [path('M5 4L12 11L12 20'), path('M19 4L12 11'), path('M3 6.5L7.5 11'), path('M21 6.5L16.5 11')],
  'virus-phage': (p) => [
    poly(
      [
        [12, 2.5],
        [17, 5.5],
        [17, 9.5],
        [12, 12.5],
        [7, 9.5],
        [7, 5.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M12 12.33L12 18'),
    path('M9.5 15.5L14.5 15.5'),
    path('M12 18L7 17L5 21.5'),
    path('M12 18L17 17L19 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'animal-cell': P(6, ['live'], pop([1, 2], [13.5, 11], 0.08), on([3, 4, 5], [11, 12.5], wave(1, { n: 1, y: 0.8 }))),
  'plant-cell': P(4, ['live'], pop(2, [14.5, 9.5], 0.15), pop(3, [10.5, 13.16], 0.08)),
  'cell-division': P(
    3,
    ['split'],
    on(1, [7.5, 12], pulse(1, { t: 0, w: 0.8, x: -1 })),
    on(2, [16.5, 12], pulse(1, { t: 0.2, w: 0.8, x: 1 })),
  ),
  chromosome: P(1, ['pinch'], pop(ALL, [12, 12], 0.08)),
  'rna-strand': P(
    5,
    ['read'],
    on(1, [12.95, 5], pulse(1, { t: 0, w: 0.5, x: 1 })),
    on(2, [11.5, 9.5], pulse(1, { t: 0.15, w: 0.5, x: 1 })),
    on(3, [13.4, 13.8], pulse(1, { t: 0.3, w: 0.5, x: 1 })),
    on(4, [13.75, 18], pulse(1, { t: 0.45, w: 0.5, x: 1 })),
  ),
  antibody: P(4, ['bind'], swing([0, 2], [12, 11], -6), swing([1, 3], [12, 11], 6)),
  'virus-phage': P(5, ['land'], press([0, 1, 2], [12, 18], 1), press([3, 4], [12, 21.5], 0.8)),
}
