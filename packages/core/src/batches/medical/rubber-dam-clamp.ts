// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rubber-dam-clamp': 'medical',
  'cheek-retractor': 'medical',
  'cotton-roll': 'medical',
  'apex-locator': 'medical',
  'mouth-prop': 'medical',
  'dental-loupes': 'medical',
  'matrix-band': 'medical',
  'orthodontic-pliers': 'medical',
  'palate-expander': 'medical',
  'endodontic-file': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'rubber-dam-clamp': () => [
    path('M3 4L10.5 4C7.5 6 7.5 9 10.5 11L4.5 11C3.5 11 3 10.5 3 9.5Z'),
    path('M21 4L13.5 4C16.5 6 16.5 9 13.5 11L19.5 11C20.5 11 21 10.5 21 9.5Z'),
    path('M4.5 11C3 24 21 24 19.5 11'),
    path('M9 11C8.5 17.5 15.5 17.5 15 11'),
  ],
  'cheek-retractor': (p) => [
    path('M8 4C3.5 3.5 6.5 9 4 12S3.5 20.5 8 20'),
    path('M16 4C20.5 3.5 17.5 9 20 12S20.5 20.5 16 20'),
    rect(8.5, 9, 7, 6, R(2.5, p, 3)),
    path('M8.5 12L15.5 12'),
  ],
  'cotton-roll': (p) => [
    poly(
      [
        [1.92, 14.17],
        [17.49, 3.27],
        [22.08, 9.83],
        [6.51, 20.73],
      ],
      [3.5, 3.5, 3.5, 3.5],
      p,
    ),
    path('M9 13C10 12.5 10.5 13 11.5 12.5'),
    path('M12.5 10.5C13.5 10 14 10.5 15 10'),
    dot(9.5, 16),
  ],
  'apex-locator': (p) => [
    rect(3, 8, 13, 13, R(2.5, p, 6.5)),
    rect(6, 11, 7, 5, R(1, p, 2.5)),
    path('M7 18.5L9 18.5'),
    path('M13 8C13 2.5 20 2.5 20 8L20 16L18 18.5'),
  ],
  'mouth-prop': (p) => [
    poly(
      [
        [3.5, 8],
        [20.5, 4],
        [20.5, 20],
        [3.5, 16],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M7.5 7.08L7.5 16.92'),
    path('M12 6.03L12 17.97'),
    path('M16.5 4.97L16.5 19.03'),
  ],
  'dental-loupes': (p) => [
    round(7, 14, 4.5, p),
    round(17, 14, 4.5, p),
    round(7, 14, 2, p),
    round(17, 14, 2, p),
    path('M11.39 13C11.8 12 12.2 12 12.61 13'),
    path('M2.5 13.02L2.5 8L4.5 6M21.5 13L21.5 8L19.5 6'),
  ],
  'matrix-band': (p) => [
    path(
      'M5.5 8.5C5.5 4 8 2 11 4C14 2 16.5 4 16.5 8.5C16.5 11.5 15.5 12.5 15 15.5S14.5 21 13.3 21S12.5 15.5 11 15.5S10 21 8.7 21S7.5 18.5 7 15.5S5.5 11.5 5.5 8.5Z',
    ),
    rect(3.5, 8.5, 15, 4, R(2, p, 2)),
    path('M18.5 10.5L21 10.5'),
  ],
  'orthodontic-pliers': (p) => [
    round(12, 11.5, 2, p),
    path('M11.11 9.71L8 3.5L10.5 3.5'),
    path('M12.89 9.71L16 3.5L13.5 3.5'),
    path('M11.11 13.29C9.5 16 6.5 17 7 21.5'),
    path('M12.89 13.29C14.5 16 17.5 17 17 21.5'),
  ],
  'palate-expander': (p) => [
    path('M3.5 21L3.5 11.5C3.5 0.5 20.5 0.5 20.5 11.5L20.5 21'),
    rect(9, 11, 6, 6, R(1, p, 3)),
    path('M3.72 9.44L9 12'),
    path('M20.28 9.44L15 12'),
    path('M3.5 19L9 16'),
    path('M20.5 19L15 16'),
  ],
  'endodontic-file': (p) => [
    rect(8.5, 2.5, 7, 5.5, R(2, p, 2.75)),
    path('M9 11L15 11'),
    path('M12 8V11'),
    path('M12 11L14 12.5L10.5 14.5L13.5 16.5L11 18.5L12 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'rubber-dam-clamp': P(4, ['press'], press(ALL, [12, 12.38], 1)),
  'cheek-retractor': P(4, ['lift'], lift(0, [2.91, 12], 1)),
  'cotton-roll': P(4, ['rattle'], rattle(ALL, [12, 12], 1)),
  'apex-locator': P(4, ['swing'], swing(3, [13, 8], 5)),
  'mouth-prop': P(4, ['press'], press(ALL, [3.5, 12], 1)),
  'dental-loupes': P(6, ['lift'], lift(ALL, [12, 18.5], 1)),
  'matrix-band': P(3, ['press'], press(1, [11, 10.5], 1)),
  'orthodontic-pliers': P(5, ['press'], press([3, 4], [12, 11], 1)),
  'palate-expander': P(6, ['press'], press(ALL, [12, 12.13], 1)),
  'endodontic-file': P(4, ['rattle'], rattle(ALL, [12, 12], 1)),
}
