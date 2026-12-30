// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'vitamin-bottle': 'health',
  'gummy-vitamin': 'health',
  'fish-oil-softgel': 'health',
  'herbal-tincture': 'health',
  'pregnancy-test': 'health',
  'rapid-test-cassette': 'health',
  'nasal-swab': 'health',
  'thermometer-strip': 'health',
}

export const recipes: Record<string, Recipe> = {
  'vitamin-bottle': (p) => [
    rect(7.5, 2.5, 9, 4, R(1, p, 2)),
    rect(5.5, 6.5, 13, 15, R(3, p, 6.5)),
    path('M9 11.5L12 17.5L15 11.5'),
  ],
  'gummy-vitamin': () => [
    path(
      'M8.5 3.5C9.3 2.7 10.7 2.9 11.1 3.5L12.9 3.5C13.3 2.9 14.7 2.7 15.5 3.5S16.1 5.5 15.4 6.1C16 7.1 16 8.3 15.6 9.3C17.1 9.5 19.5 10.3 19.5 12S17.5 13.9 16.2 13.5C16.2 14.7 16.4 15.7 17 16.5C18.1 18 18.2 20.5 16.2 20.8C14.6 21.1 13.4 19.9 13 18.5L11 18.5C10.6 19.9 9.4 21.1 7.8 20.8C5.8 20.5 5.9 18 7 16.5C7.6 15.7 7.8 14.7 7.8 13.5C6.5 13.9 4.5 13.7 4.5 12S6.9 9.5 8.4 9.3C8 8.3 8 7.1 8.6 6.1C7.9 5.5 7.7 4.3 8.5 3.5Z',
    ),
    dot(10.5, 7),
    dot(13.5, 7),
  ],
  'fish-oil-softgel': () => [
    path('M12 2.5C17 2.5 19.5 7 19.5 12S17 21.5 12 21.5S4.5 17 4.5 12S7 2.5 12 2.5Z'),
    path('M8 12C10.5 8.5 13.5 8.5 15.5 12C13.5 15.5 10.5 15.5 8 12Z'),
    path('M15.5 12L17 10L17 14Z'),
  ],
  'herbal-tincture': (p) => [
    path('M10 6.5L10 4.5C10 1.8 14 1.8 14 4.5L14 6.5'),
    rect(9, 6.5, 6, 3, R(0.8, p, 1.5)),
    path(
      'M9.23 9.27C7 10 6 11.5 6 13.5L6 19.5C6 20.7 6.8 21.5 8 21.5L16 21.5C17.2 21.5 18 20.7 18 19.5L18 13.5C18 11.5 17 10 14.77 9.27',
    ),
    path('M12 11.5C16.5 13.7 16.5 17.5 12 19.5C7.5 17.5 7.5 13.7 12 11.5Z'),
    path('M12 15.5L12 19.5'),
  ],
  'pregnancy-test': (p) => [
    poly(
      [
        [11.29, 7.05],
        [16.95, 12.71],
        [7.76, 21.9],
        [2.1, 16.24],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    poly(
      [
        [17.66, 3.51],
        [20.49, 6.34],
        [15.54, 11.29],
        [12.71, 8.46],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [10.94, 10.23],
        [13.77, 13.06],
        [8.82, 18.01],
        [5.99, 15.18],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8.46 12.71L11.29 15.54'),
  ],
  'rapid-test-cassette': (p) => [
    rect(5.5, 2.5, 13, 19, R(3, p, 6.5)),
    rect(9, 5.5, 6, 8.5, R(1, p, 3)),
    path('M9 8.5L15 8.5'),
    path('M9 11L15 11'),
    round(12, 18, 1.5, p),
  ],
  'nasal-swab': (p) => [
    path('M11 2.5C11 7.5 3.5 11 3.5 14.5C3.5 16.5 5.2 17.3 7 16.7C7.5 18.2 9 19.2 10.5 18.7'),
    path('M13.24 17.11L20.5 21.5'),
    poly(
      [
        [8.08, 16.05],
        [9.58, 13.45],
        [13.92, 15.95],
        [12.42, 18.55],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'thermometer-strip': (p) => [
    round(12, 12, 9.5, p),
    rect(5, 6.5, 14, 4.5, R(1, p, 2.25)),
    path('M9.7 6.5L9.7 11M14.3 6.5L14.3 11'),
    dot(8.5, 14),
    dot(15.5, 14),
    path('M9.5 17C11 18 13 18 14.5 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'vitamin-bottle': P(3, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'gummy-vitamin': P(3, ['pop'], pop(ALL, [12, 20.85], 0.1)),
  'fish-oil-softgel': P(3, ['swing'], swing([1, 2], [12.5, 12], 12)),
  'herbal-tincture': P(5, ['press'], press(0, [12, 4.49], 0.8)),
  'pregnancy-test': P(4, ['pop'], pop([2, 3], [9.88, 14.12], 0.12)),
  'rapid-test-cassette': P(5, ['pop'], pop(4, [12, 18], 0.2)),
  'nasal-swab': P(3, ['press'], press([1, 2], [14.56, 17.75], 1)),
  'thermometer-strip': P(6, ['rattle'], rattle([1, 2], [12, 8.75], 0.8)),
}
