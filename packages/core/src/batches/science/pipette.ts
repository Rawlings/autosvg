// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  pipette: 'science',
  'clamp-holder': 'science',
  'centrifuge-machine': 'science',
  'condenser-tube': 'science',
  'cold-trap': 'science',
  'vacuum-desiccator': 'science',
  'fume-cupboard': 'science',
  'conductivity-probe': 'science',
  spectrometer: 'science',
  'glass-ampoule': 'science',
}

export const recipes: Record<string, Recipe> = {
  pipette: (p) => [
    rect(8.5, 2.5, 4, 3, R(1, p, 1.5)),
    rect(7, 5.5, 7, 8, R(2, p, 3.5)),
    path('M8.11 13.29L9.5 19.5L11.5 19.5L12.89 13.29'),
    path('M10.5 19.5L10.5 21.5'),
    path('M14 7L15.5 7C17 7 17.5 8 17.5 9.5'),
    path('M9 9.5L12 9.5'),
  ],
  'clamp-holder': (p) => [
    rect(7.5, 8, 9, 8, R(2, p, 4)),
    path('M10.5 2.5L10.5 8'),
    path('M10.5 16L10.5 21.5'),
    path('M16.5 12L21.5 12'),
    path('M3 12L7.5 12'),
    path('M3 9.5L3 14.5'),
    round(13.5, 12, 1, p),
  ],
  'centrifuge-machine': (p) => [
    path('M4.57 11.68C4.5 5.5 7.5 3 12 3S19.5 5.5 19.43 11.68'),
    rect(3, 11.5, 18, 8.5, R(2.5, p, 4.25)),
    path('M8.5 6.5L10.5 11.5'),
    path('M15.5 6.5L13.5 11.5'),
    round(16, 16, 1.5, p),
    path('M6.5 16L11 16'),
    path('M6 20L6 21.5'),
    path('M18 20L18 21.5'),
  ],
  'condenser-tube': (p) => [
    rect(7.5, 5.5, 9, 13, R(3, p, 4.5)),
    path('M12 2.5L12 6C12 7.5 14 7.5 14 9S10 10.5 10 12S14 13.5 14 15S12 16.5 12 18L12 21.5'),
    path('M16.5 8.5L20 8.5'),
    path('M4 15.5L7.5 15.5'),
  ],
  'cold-trap': () => [
    path('M5 8.5L5 16.5C5 19.5 8 21.5 12 21.5S19 19.5 19 16.5L19 8.5'),
    path('M3.5 8.5L20.5 8.5'),
    path('M9 2.5L9 15C9 19 15 19 15 15L15 2.5'),
    path('M5 13L9 13'),
    path('M15 13L19 13'),
  ],
  'vacuum-desiccator': () => [
    path('M4 11C4 6.5 7.5 5 12 5S20 6.5 20 11'),
    path('M2.5 11L21.5 11'),
    path('M4.5 11L4.5 15.5C4.5 19.5 7.5 21.5 12 21.5S19.5 19.5 19.5 15.5L19.5 11'),
    path('M4.5 15.5L19.5 15.5'),
    path('M12 5L12 2.5'),
    path('M9.5 2.5L14.5 2.5'),
  ],
  'fume-cupboard': (p) => [
    rect(3, 5, 18, 13.5, R(1.5, p, 6.75)),
    poly(
      [
        [8.5, 5],
        [8.5, 2.5],
        [15.5, 2.5],
        [15.5, 5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(6, 8, 12, 10.5, R(0.5, p, 5.25)),
    poly(
      [
        [10.75, 10.5],
        [13.25, 10.5],
        [13.25, 12.5],
        [15, 15.5],
        [9, 15.5],
        [10.75, 12.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M5.5 18.5L5.5 21.5'),
    path('M18.5 18.5L18.5 21.5'),
  ],
  'conductivity-probe': (p) => [
    path('M12 6L12 5C12 2.5 18 2.5 18 5L18 8'),
    rect(9, 6, 6, 9, R(2, p, 3)),
    rect(8, 15, 8, 6.5, R(2, p, 3.25)),
    path('M10.5 18L10.5 21.5'),
    path('M13.5 18L13.5 21.5'),
    path('M2.5 17C3.5 16 4.5 16 5.5 17'),
    path('M18.5 17C19.5 16 20.5 16 21.5 17'),
  ],
  spectrometer: (p) => [
    rect(2.5, 7, 19, 12, R(2.5, p, 6)),
    poly(
      [
        [5, 7],
        [5, 3.5],
        [11, 3.5],
        [11, 7],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M5.5 15.5L7 15.5L8 11L9.5 15.5L11 13L12 15.5L14 15.5'),
    dot(17.5, 11),
    dot(17.5, 15),
    path('M5 19L5 20.5'),
    path('M19 19L19 20.5'),
  ],
  'glass-ampoule': () => [
    path(
      'M12 2.5C13.2 4 14 5.5 14 6.7C14 7.7 13.2 8 13.2 9S16.5 11 16.5 13.5L16.5 19.5C16.5 20.6 15.6 21.5 14.5 21.5L9.5 21.5C8.4 21.5 7.5 20.6 7.5 19.5L7.5 13.5C7.5 11 10.8 10 10.8 9S10 7.7 10 6.7C10 5.5 10.8 4 12 2.5Z',
    ),
    path('M7.5 15L16.5 15'),
    path('M10.8 9L13.2 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  pipette: P(6, ['press'], press(0, [10.5, 2.5], 1)),
  'clamp-holder': P(7, ['swing'], swing([4, 5], [7.5, 12], 10)),
  'centrifuge-machine': P(8, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'condenser-tube': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'cold-trap': P(5, ['press'], press(2, [12, 2.5], 1)),
  'vacuum-desiccator': P(6, ['lift'], lift([0, 4, 5], [12, 11], 1)),
  'fume-cupboard': P(6, ['lift'], lift(3, [12, 13], 1)),
  'conductivity-probe': P(7, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  spectrometer: P(7, ['flicker'], flicker(2, [9.75, 15.5])),
  'glass-ampoule': P(3, ['press'], press(ALL, [12, 21.5], 1)),
}
