// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'notary-stamp': 'office',
  'sealed-envelope': 'office',
  'contract-scroll': 'office',
  'fountain-pen-signature': 'office',
  'thumbprint-ink': 'office',
  'evidence-marker': 'office',
  'magnifying-glass-print': 'office',
  footprint: 'office',
  'case-board': 'office',
  'red-string-board': 'office',
}

export const recipes: Record<string, Recipe> = {
  'notary-stamp': (p) => [
    round(12, 5.5, 3, p),
    path('M10.66 8.18C11 11 10 12.5 9.5 13.5L14.5 13.5C14 12.5 13 11 13.34 8.18'),
    rect(4.5, 13.5, 15, 4, R(1.5, p, 2)),
    path('M5 21L19 21'),
  ],
  'sealed-envelope': (p) => [
    rect(2.5, 5, 19, 14, R(2, p, 7)),
    path('M2.6 6.37L12 12.5L21.4 6.37'),
    round(12, 14, 3, p),
    dot(12, 14),
  ],
  'contract-scroll': (p) => [
    rect(3, 3, 18, 4, R(2, p, 2)),
    path('M5 7L5 19C5 20.1 5.9 21 7 21L17 21C18.1 21 19 20.1 19 19L19 7'),
    path('M8.5 11L15.5 11'),
    path('M8.5 14L15.5 14'),
    path('M8.5 18C10 15.5 11 16.5 10.5 18S12 18 12.5 17.5S13.5 18.5 15.5 17'),
  ],
  'fountain-pen-signature': () => [
    path('M11.5 14L11 9L18 3L21.5 6.5L15.5 13.5Z'),
    path('M11.5 14L14.7 10.8'),
    dot(16, 9.5),
    path('M3 20.5C5.5 16 8 16 7 19S9 20.5 10.5 18.5S12 21 14 20S17 19 20 20'),
  ],
  'thumbprint-ink': (p) => [
    path('M5.5 12.5L5.5 9.5C5.5 0.5 18.5 0.5 18.5 9.5L18.5 11.5'),
    path('M9 13.5L9 9.5C9 5.5 15 5.5 15 9.5C15 11 15 12.5 15.5 13.5'),
    path('M12 9.5L12 13.5'),
    rect(3, 16.5, 18, 4.5, R(1.5, p, 2.25)),
  ],
  'evidence-marker': (p) => [
    poly(
      [
        [8, 4],
        [16, 4],
        [20, 20.5],
        [4, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10.5 10L12.5 8.5L12.5 16.5M10.5 16.5L14.5 16.5'),
    path('M2.5 20.5L21.5 20.5'),
  ],
  'magnifying-glass-print': (p) => [
    round(10, 10, 7.5, p),
    path('M15.3 15.3L21 21'),
    path('M6 12.5C5.7 8.5 7.3 5.8 10 5.8S14.3 8.3 14 12'),
    path('M8.8 13.8C9.1 12.2 8.2 8.8 10 8.8S11.4 11.2 11.2 13.5'),
  ],
  footprint: () => [
    path('M12 2.5C15.5 2.5 17 5.5 16.5 9C16.2 11 15.5 12 15.5 14L8.5 14C8.5 12 7.8 11 7.5 9C7 5.5 8.5 2.5 12 2.5Z'),
    path('M8.5 16.5L15.5 16.5L15.5 18C15.5 20 14 21.5 12 21.5S8.5 20 8.5 18Z'),
    path('M9.5 6L14.5 6'),
    path('M9.5 9.5L14.5 9.5'),
  ],
  'case-board': (p) => [
    rect(2.5, 3.5, 19, 17, R(2, p, 8.5)),
    poly(
      [
        [5.11, 7.38],
        [10.06, 6.68],
        [10.89, 12.62],
        [5.94, 13.32],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [13.8, 7.17],
        [18.75, 7.87],
        [18.2, 11.83],
        [13.25, 11.13],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6 17L11 17'),
    path('M14 15L18 15'),
    path('M14 17.5L18 17.5'),
  ],
  'red-string-board': (p) => [
    rect(2.5, 3.5, 19, 17, R(2, p, 8.5)),
    round(7, 8, 1.5, p),
    round(17, 9, 1.5, p),
    round(11, 16, 1.5, p),
    path('M8.4 8.1L15.5 8.9'),
    path('M16 10.2L12 14.9'),
    path('M10.3 14.7L7.6 9.4'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'notary-stamp': P(4, ['press'], press([0, 1, 2], [12, 17.5], 1.5)),
  'sealed-envelope': P(4, ['pop'], pop([2, 3], [12, 14], 0.15)),
  'contract-scroll': P(5, ['swing'], swing(ALL, [12, 3], 4)),
  'fountain-pen-signature': P(4, ['lift'], lift([0, 1, 2], [16.25, 8.5], 1)),
  'thumbprint-ink': P(4, ['press'], press([0, 1, 2], [12, 13.5], 1.5)),
  'evidence-marker': P(3, ['pop'], pop([0, 1], [12, 20.5], 0.1)),
  'magnifying-glass-print': P(4, ['swing'], swing(ALL, [11.75, 11.75], 8)),
  footprint: P(4, ['press'], press(ALL, [12, 21.5], 1)),
  'case-board': P(6, ['swing'], swing(1, [8, 7], 8), swing(2, [16, 7.5], 8)),
  'red-string-board': P(7, ['pop'], pop([1, 2, 3, 4, 5, 6], [12, 12], 0.08)),
}
