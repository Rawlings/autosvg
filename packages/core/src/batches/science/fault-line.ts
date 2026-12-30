// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fault-line': 'science',
  'fold-mountain': 'science',
  'earth-core': 'science',
  'tectonic-plates': 'science',
  seismograph: 'science',
  seismometer: 'science',
  'core-sample': 'science',
  'core-drill': 'science',
  'soil-auger': 'science',
}

export const recipes: Record<string, Recipe> = {
  'fault-line': (p) => [
    poly(
      [
        [2.5, 6],
        [9.5, 6],
        [13.5, 20.5],
        [2.5, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [13, 3.5],
        [21.5, 3.5],
        [21.5, 18],
        [17, 18],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M2.5 13L11.5 13'),
    path('M14.95 10.5L21.5 10.5'),
  ],
  'fold-mountain': (p) => [
    poly(
      [
        [2.5, 19.5],
        [12, 2.5],
        [21.5, 19.5],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
    path('M7.8 10C9.2 8 10.6 8 12 10S14.8 12 16.2 10'),
    path('M5 15C7.3 12.2 9.7 12.2 12 15S16.7 17.8 19 15'),
  ],
  'earth-core': () => [
    path('M21.5 12C21.5 17.2 17.2 21.5 12 21.5S2.5 17.2 2.5 12S6.8 2.5 12 2.5L12 12Z'),
    path('M12 5.5C15.6 5.5 18.5 8.4 18.5 12'),
    path('M12 9C13.7 9 15 10.3 15 12'),
  ],
  'tectonic-plates': () => [
    path('M2.5 12L8 12L12 5L16 12L21.5 12'),
    path('M3 17.5L9.5 17.5'),
    path('M7.5 15.5L9.5 17.5L7.5 19.5'),
    path('M21 17.5L14.5 17.5'),
    path('M16.5 15.5L14.5 17.5L16.5 19.5'),
  ],
  seismograph: (p) => [
    rect(2.5, 4, 19, 16, R(2.5, p, 8)),
    path('M2.5 12L6.5 12L8 9L10.5 16.5L13 6.5L15.5 15L17 12L21.5 12'),
  ],
  seismometer: (p) => [
    rect(2.5, 16, 19, 4, R(1, p, 2)),
    rect(4.5, 6.5, 9, 9.5, R(2, p, 4.5)),
    path('M18.5 16L18.5 4'),
    path('M18.5 4L13.5 9.5'),
    path('M4.5 11.5L6.5 11.5L8 9.5L10 13.5L11.5 11.5L13.5 11.5'),
  ],
  'core-sample': () => [
    path('M7 5C7 3.6 9.2 2.5 12 2.5S17 3.6 17 5S14.8 7.5 12 7.5S7 6.4 7 5Z'),
    path('M7 5L7 19C7 20.4 9.2 21.5 12 21.5S17 20.4 17 19L17 5'),
    path('M7 11.5C8.5 13.5 15.5 13.5 17 11.5'),
    path('M7 16.5C8.5 18.5 15.5 18.5 17 16.5'),
    dot(11, 10.5),
  ],
  'core-drill': (p) => [
    rect(7.5, 2.5, 9, 6, R(2, p, 3)),
    path('M12 8.5L12 11'),
    path('M7 11L17 11L17 21.5L14.5 19.5L12 21.5L9.5 19.5L7 21.5Z'),
    path('M3.5 5.5L7.5 5.5'),
    path('M16.5 5.5L20.5 5.5'),
  ],
  'soil-auger': () => [
    path('M6 3L18 3'),
    path('M12 3L12 11'),
    path('M8.5 11L15.5 11L15.5 18.5L14 21.5L12 19L10 21.5L8.5 18.5Z'),
    path('M12 11L12 15.5'),
    path('M4 21.5L6 21.5'),
    path('M18 21.5L20 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fault-line': P(4, ['lift'], lift([1, 3], [17.41, 10.75], 1.2)),
  'fold-mountain': P(3, ['pop'], pop(ALL, [12, 19.5], 0.06)),
  'earth-core': P(3, ['pop'], pop([1, 2], [12, 12], 0.08)),
  'tectonic-plates': P(5, ['press'], press([1, 2], [9.5, 17.5], 1.2), press([3, 4], [14.5, 17.5], 1.2)),
  seismograph: P(2, ['rattle'], rattle(1, [12, 11.5], 0.8)),
  seismometer: P(5, ['swing'], swing(3, [18.5, 4], 6)),
  'core-sample': P(5, ['lift'], lift(ALL, [12, 21.5], 1)),
  'core-drill': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'soil-auger': P(6, ['press'], press([0, 1, 2, 3], [12, 21.5], 1)),
}
