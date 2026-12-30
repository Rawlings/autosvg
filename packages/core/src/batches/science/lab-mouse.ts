// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lab-mouse': 'science',
  nematode: 'science',
  planarian: 'science',
  'hydra-polyp': 'science',
  'coral-branch': 'science',
  'jellyfish-polyp': 'science',
  'double-helix-break': 'science',
  'gene-scissors': 'science',
  'phylogenetic-tree': 'science',
  'food-web': 'science',
}

export const recipes: Record<string, Recipe> = {
  'lab-mouse': (p) => [
    path(
      'M7 16.5C4.5 16.5 3 14.5 3 12.5S4.5 9 6.5 8C9 6.5 12 7 14 8.5C16.5 8.5 19 10.5 21.5 13.5C19.5 15 17.5 16.5 15 16.5Z',
    ),
    round(14, 6.5, 2, p),
    dot(17, 12),
    path('M7 16.5C4.5 18.5 9 19.5 14 19'),
  ],
  nematode: () => [
    path(
      'M3 20.5C2.5 15 5 11.5 9 12.5C11.5 13.2 13.2 15.5 15 15C17.5 14.3 13.5 10.5 14.5 7C15.5 3.5 20.5 2.5 21 5.5C21.3 8 18 6.5 17.5 8.5C17 10.5 21 13 19 17C17 20.5 13 19 10 17S5 16.5 3 20.5Z',
    ),
    dot(18.5, 5),
  ],
  planarian: () => [
    path(
      'M12 3C13 4.5 15 5 17 4C18 6 16.5 8 15.5 9C16.5 12 15 18 12 21.5C9 18 7.5 12 8.5 9C7.5 8 6 6 7 4C9 5 11 4.5 12 3Z',
    ),
    dot(10.5, 7.5),
    dot(13.5, 7.5),
    path('M12 11V16'),
  ],
  'hydra-polyp': () => [
    path('M9.5 20.5C10 16 9.5 13 9.5 11.5C9.5 9.8 14.5 9.8 14.5 11.5C14.5 13 14 16 14.5 20.5'),
    path('M6.5 20.5L17.5 20.5'),
    path('M10.2 10.5C8 9 8.5 6 5 6S4 3 3.5 3'),
    path('M11.5 10.25C11.5 7 9.5 5 11.5 2.5'),
    path('M12.94 10.31C13 7 16 6.5 15.5 3'),
    path('M13.92 10.64C17 10 17 7 20.5 7.5'),
  ],
  'coral-branch': () => [
    path(
      'M12 19.5L12 15C12 12 8 12 8 9L8 3M8.15 9.95C6 10 4 8.5 3.5 6M11.85 14.05C12 11.5 15.5 11 16 8.5S15 5 16.5 3M16 8.5C18.5 8.5 20 7.5 20.5 5.5',
    ),
    path('M12 17.5C8.5 17.5 5 16.5 3.5 13M12 16.5C16 16.5 19 15 20.5 11.5'),
    path('M7 21.5C7 19.5 9.5 19.5 12 19.5S17 19.5 17 21.5Z'),
  ],
  'jellyfish-polyp': () => [
    path(
      'M6.5 9L17.5 9C17.5 13 15 14.5 13.5 16L13.5 19.5C14.5 20 15.5 20.5 15.5 21.5L8.5 21.5C8.5 20.5 9.5 20 10.5 19.5L10.5 16C9 14.5 6.5 13 6.5 9Z',
    ),
    path('M7.5 9C7 6.5 3.5 7 3.5 3.5'),
    path('M10.5 9C10.5 6.5 8.5 5.5 9.5 2.5'),
    path('M13.5 9C13.5 6.5 15.5 5.5 14.5 2.5'),
    path('M16.5 9C17 6.5 20.5 7 20.5 3.5'),
  ],
  'double-helix-break': (p) => [
    path('M7 2.5C7 6 17 6.5 17 10'),
    path('M17 2.5C17 6 7 6.5 7 10'),
    path('M17 14C17 17.5 7 18 7 21.5'),
    path('M7 14C7 17.5 17 18 17 21.5'),
    pline(
      [
        [3.5, 12],
        [9, 11],
        [15, 13],
        [20.5, 12],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
  'gene-scissors': (p) => [
    round(5.5, 6, 2.5, p),
    round(5.5, 17, 2.5, p),
    path('M7.5 7.5L16 15.5'),
    path('M7.5 15.5L16 7.5'),
    path('M20 2.5C17 6 17 8.5 19 11.5S21 18 18 21.5'),
  ],
  'phylogenetic-tree': () => [
    path(
      'M3 12L7 12M7 6.5L7 17.5M7 6.5L12 6.5M12 3.5L12 9.5M12 3.5L21 3.5M12 9.5L21 9.5M7 17.5L14 17.5M14 14.5L14 20.5M14 14.5L21 14.5M14 20.5L21 20.5',
    ),
  ],
  'food-web': (p) => [
    round(12, 5, 2.5, p),
    round(5, 12, 2.5, p),
    round(19, 12, 2.5, p),
    path(
      'M12 21.5C8.5 21.5 7.5 19 7.5 16.5C10.5 16.5 12 18 12 21.5C12 18 13.5 16.5 16.5 16.5C16.5 19 15.5 21.5 12 21.5Z',
    ),
    path('M6.8 10.2L10.2 6.8M17.2 10.2L13.8 6.8'),
    path('M7.5 16.5L5.8 14.3M16.5 16.5L18.2 14.3'),
    path('M7.5 12L16.5 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lab-mouse': P(4, ['sniff'], rattle(2, [17, 12], 0.8), swing(3, [7, 16.5], 6)),
  nematode: P(2, ['wriggle'], swing(ALL, [11.98, 12.11], 10)),
  planarian: P(4, ['glide'], swing(ALL, [12, 21.5], 8)),
  'hydra-polyp': P(6, ['sway'], swing([2, 3], [12, 11], -6), swing([4, 5], [12, 11], 6)),
  'coral-branch': P(3, ['sway'], swing([0, 1], [12, 19.5], 4), pop(2, [12, 21.5], 0.05)),
  'jellyfish-polyp': P(5, ['pulse'], swing([1, 2], [12, 9], -6), swing([3, 4], [12, 9], 6)),
  'double-helix-break': P(5, ['break'], press([0, 1], [12, 2.5], -1), press([2, 3], [12, 21.5], -1)),
  'gene-scissors': P(5, ['cut'], swing([0, 2], [11.7, 11.5], 8), swing([1, 3], [11.7, 11.5], -8)),
  'phylogenetic-tree': P(1, ['branch'], pop(ALL, [3, 12], 0.06), swing(ALL, [3, 12], 3)),
  'food-web': P(7, ['flow'], pop(0, [12, 5], 0.15), pop([1, 2], [12, 12], 0.12)),
}
