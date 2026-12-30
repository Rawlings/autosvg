// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ultrasound-gel-bottle': 'medical',
  'x-ray-cassette': 'medical',
  'film-viewer-box': 'medical',
  'lead-gloves': 'medical',
  'contrast-bottle': 'medical',
  'imaging-table': 'medical',
  'ct-slice-scan': 'medical',
  'scintigraphy-scan': 'medical',
  'mammogram-film': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'ultrasound-gel-bottle': (p) => [
    poly(
      [
        [10.5, 2.5],
        [13.5, 2.5],
        [14.5, 6.5],
        [9.5, 6.5],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path(
      'M9.9 6.19C8 8 6.5 8.5 6.5 11L6.5 19C6.5 20.5 7.5 21.5 9 21.5L15 21.5C16.5 21.5 17.5 20.5 17.5 19L17.5 11C17.5 8.5 16 8 14.1 6.19',
    ),
    path('M12 11C13.6 13.2 15 14.8 15 16.5C15 18.2 13.7 19.5 12 19.5S9 18.2 9 16.5C9 14.8 10.4 13.2 12 11Z'),
  ],
  'x-ray-cassette': (p) => [
    rect(3.5, 3, 17, 18.5, R(2.5, p, 8.5)),
    path('M9 6.5L15 6.5'),
    path(
      'M8.29 15.28C6.17 15.28 6.52 17.76 8.29 17.4C7.93 19.17 10.41 19.52 10.41 17.4L14.65 13.16C16.77 13.16 16.42 10.68 14.65 11.04C15.01 9.27 12.53 8.92 12.53 11.04Z',
    ),
  ],
  'film-viewer-box': (p) => [
    rect(2.5, 5.5, 19, 15, R(2, p, 7.5)),
    path('M12 5.5L12 20.5'),
    path('M5 12C5 8.8 9.5 8.8 9.5 12C9.5 13.1 8.9 13.5 8.5 14L8.5 16L6 16L6 14C5.6 13.5 5 13.1 5 12Z'),
    path(
      'M15 9.5C15 8 18.5 8 18.5 9.5C18.5 10.2 17.8 10.4 17.8 11L17.8 15C17.8 15.6 18.5 15.8 18.5 16.5C18.5 18 15 18 15 16.5C15 15.8 15.7 15.6 15.7 15L15.7 11C15.7 10.4 15 10.2 15 9.5Z',
    ),
    path('M6 3.5L8.5 3.5M15.5 3.5L18 3.5'),
  ],
  'lead-gloves': () => [
    path(
      'M4 21.5L4 13.5L2.5 10C2.2 9.2 3.3 8.5 4 9.3L5.5 11L5.5 4.5C5.5 3.2 7.5 3.2 7.5 4.5L7.5 8L7.5 3.8C7.5 2.5 9.5 2.5 9.5 3.8L9.5 9L9.5 21.5Z',
    ),
    path(
      'M20 21.5L20 13.5L21.5 10C21.8 9.2 20.7 8.5 20 9.3L18.5 11L18.5 4.5C18.5 3.2 16.5 3.2 16.5 4.5L16.5 8L16.5 3.8C16.5 2.5 14.5 2.5 14.5 3.8L14.5 9L14.5 21.5Z',
    ),
    path('M4 17L9.5 17'),
    path('M14.5 17L20 17'),
  ],
  'contrast-bottle': (p) => [
    rect(9, 2.5, 6, 3.5, R(1, p, 1.75)),
    path(
      'M9.55 5.89C9.5 8 6 8.5 6 11.5L6 19.5C6 20.7 6.8 21.5 8 21.5L16 21.5C17.2 21.5 18 20.7 18 19.5L18 11.5C18 8.5 14.5 8 14.45 5.89',
    ),
    round(12, 15, 3, p),
    path('M12 11.8L12 18.2C7.8 18.2 7.8 11.8 12 11.8Z'),
  ],
  'imaging-table': (p) => [
    rect(2.5, 6.5, 19, 3, R(1.5, p, 1.5)),
    path('M5 6.5C5 4 8.5 4 9 6.5'),
    poly(
      [
        [10, 9.5],
        [14, 9.5],
        [15, 17],
        [9, 17],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M6 19L18 19'),
    path('M12 17L12 19'),
  ],
  'ct-slice-scan': (p) => [
    path('M12 4C18 4 21.5 7 21.5 12S18 20 12 20S2.5 17 2.5 12S6 4 12 4Z'),
    path('M9.5 7.5C7 7.5 5.5 10 5.5 13S7.5 16.5 9 15.5S10 13.5 10.5 11.5S11 7.5 9.5 7.5Z'),
    path('M14.5 7.5C17 7.5 18.5 10 18.5 13S16.5 16.5 15 15.5S14 13.5 13.5 11.5S13 7.5 14.5 7.5Z'),
    round(12, 16.5, 1, p),
  ],
  'scintigraphy-scan': (p) => [
    rect(3, 2.5, 18, 19, R(2.5, p, 9)),
    round(12, 7, 2, p),
    path('M7 14C7 11 9 10 12 10S17 11 17 14M9.5 13L9.5 18M14.5 13L14.5 18'),
    dot(12, 14),
    dot(9, 10.5),
  ],
  'mammogram-film': (p) => [
    rect(3.5, 2.5, 17, 19, R(2.5, p, 8.5)),
    path('M8 6C8.5 9 16 11 16 15.5C16 17.5 14.5 18.5 13 18.5C11 18.5 9.5 17.5 8 18'),
    dot(11, 14),
    path('M16 5.5L17.5 5.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ultrasound-gel-bottle': P(3, ['press'], press(0, [12, 6.5], 1)),
  'x-ray-cassette': P(3, ['lift'], lift(ALL, [12, 12.25], 1)),
  'film-viewer-box': P(5, ['lift'], flicker([2, 3], [11.75, 13])),
  'lead-gloves': P(4, ['lift'], lift(ALL, [12, 12.16], 1)),
  'contrast-bottle': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'imaging-table': P(5, ['lift'], lift([0, 1], [12, 7.06], 1)),
  'ct-slice-scan': P(4, ['pop'], pop([1, 2], [12, 11.73], 0.12)),
  'scintigraphy-scan': P(5, ['pop'], pop([3, 4], [10.5, 12.25], 0.5)),
  'mammogram-film': P(4, ['pop'], pop(2, [11, 14], 0.5)),
}
