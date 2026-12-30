// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'patent-certificate': 'office',
  'trademark-symbol': 'office',
  'copyright-symbol': 'office',
  'registered-symbol': 'office',
  'paragraph-symbol': 'office',
  'section-symbol': 'office',
  'legal-binder': 'office',
  'deposition-recorder': 'office',
  'document-magnifier': 'office',
  'redaction-marker': 'office',
}

export const recipes: Record<string, Recipe> = {
  'patent-certificate': (p) => [
    path(
      'M13 17.5L4.5 17.5C3.4 17.5 2.5 16.6 2.5 15.5L2.5 5.5C2.5 4.4 3.4 3.5 4.5 3.5L19.5 3.5C20.6 3.5 21.5 4.4 21.5 5.5L21.5 10.5',
    ),
    path('M6.5 9A2.7 2.7 0 1 1 11.9 9C11.9 10.2 10.7 10.7 10.7 11.8L7.7 11.8C7.7 10.7 6.5 10.2 6.5 9Z'),
    path('M8 14.5L10.4 14.5'),
    round(17, 14.5, 3, p),
    pline(
      [
        [15.5, 17.2],
        [15.5, 21],
        [17, 19.8],
        [18.5, 21],
        [18.5, 17.2],
      ],
      [0, 0.3, 0.3, 0.3, 0],
      p,
    ),
  ],
  'trademark-symbol': (p) => [
    path('M2.5 7L10.5 7'),
    path('M6.5 7L6.5 17'),
    pline(
      [
        [13, 17],
        [13, 7],
        [17.25, 13],
        [21.5, 7],
        [21.5, 17],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
  ],
  'copyright-symbol': (p) => [
    round(12, 12, 9, p),
    path('M15.2 9.5C14.4 8.4 13.3 8 12.2 8C10 8 8.5 9.8 8.5 12S10 16 12.2 16C13.3 16 14.4 15.5 15.2 14.5'),
  ],
  'registered-symbol': (p) => [
    round(12, 12, 9, p),
    path('M9.5 16.5L9.5 7.5L13 7.5C16.3 7.5 16.3 12.5 13 12.5L9.5 12.5'),
    path('M12.8 12.5L15.5 16.5'),
  ],
  'paragraph-symbol': () => [
    path('M13 3.5L9.5 3.5C3.5 3.5 3.5 13 9.5 13L13 13'),
    path('M13 3.5L13 20.5'),
    path('M17 3.5L17 20.5'),
    path('M13 3.5L19 3.5'),
  ],
  'section-symbol': () => [
    path('M15.5 6C15 4.2 13.5 3 11.8 3C9.8 3 8.3 4.3 8.3 6C8.3 10 16 10.5 16 14.5C16 16.3 14.5 17.5 12.5 17.7'),
    path('M8.5 18C9 19.8 10.5 21 12.2 21C14.2 21 15.7 19.7 15.7 18C15.7 14 8 13.5 8 9.5C8 7.7 9.5 6.5 11.5 6.3'),
  ],
  'legal-binder': (p) => [
    rect(5, 3, 14, 18, R(2, p, 7)),
    path('M9 3L9 21'),
    path('M12 7L16 7'),
    path('M12 10L16 10'),
    round(14, 16.5, 1.5, p),
  ],
  'deposition-recorder': (p) => [
    rect(2.5, 4, 19, 16, R(2.5, p, 8)),
    round(8, 10, 3, p),
    round(16, 10, 3, p),
    path('M8 12.8L16 12.8'),
    dot(8, 10),
    dot(16, 10),
    path('M7 16.5L9 16.5M11 16.5L13 16.5M15 16.5L17 16.5'),
  ],
  'document-magnifier': (p) => [
    path('M9.5 21L5.5 21C4.4 21 3.5 20.1 3.5 19L3.5 5C3.5 3.9 4.4 3 5.5 3L15.5 3C16.6 3 17.5 3.9 17.5 5L17.5 9'),
    path('M7.5 8L13.5 8'),
    path('M7.5 12L9.5 12'),
    round(14.5, 15, 4, p),
    path('M17.33 17.83L21 21.5'),
  ],
  'redaction-marker': (p) => [
    poly(
      [
        [17.77, 2.49],
        [22.01, 6.73],
        [14.23, 14.51],
        [9.99, 10.27],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [11.5, 9],
        [15.5, 13],
        [11, 14.5],
        [9.5, 13.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(2.5, 17.5, 12, 3.5, R(1, p, 1.75)),
    path('M17.5 19.25L21.5 19.25'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'patent-certificate': P(5, ['swing'], swing([3, 4], [17, 14.5], 8)),
  'trademark-symbol': P(3, ['pop'], pop(ALL, [12, 12], 0.12)),
  'copyright-symbol': P(2, ['pop'], pop(ALL, [12, 12], 0.12)),
  'registered-symbol': P(3, ['pop'], pop(ALL, [12, 12], 0.12)),
  'paragraph-symbol': P(4, ['press'], press(ALL, [12, 20.5], 1)),
  'section-symbol': P(2, ['pop'], pop(ALL, [12, 12], 0.1)),
  'legal-binder': P(5, ['swing'], swing(ALL, [12, 21], 4)),
  'deposition-recorder': P(7, ['swing'], swing([3, 4], [11.75, 11.15], 8)),
  'document-magnifier': P(5, ['swing'], swing([3, 4], [14.5, 15], 10)),
  'redaction-marker': P(4, ['lift'], lift([0, 1], [15.51, 8.78], 1)),
}
