// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'galaxy-collision': 'space',
  'milky-way-band': 'space',
  'meteor-shower': 'space',
  'fireball-bolide': 'space',
  'impact-crater': 'space',
  sunspot: 'space',
  'solar-prominence': 'space',
  'solar-wind': 'space',
  magnetosphere: 'space',
  analemma: 'space',
}

export const recipes: Record<string, Recipe> = {
  'galaxy-collision': () => [
    path('M9 8.5C11.5 9 11.5 13 8.5 13.5S3.5 11 5 7.5S11 3 15 5.5'),
    path('M15 15.5C12.5 15 12.5 11 15.5 10.5S20.5 13 19 16.5S13 21 9 18.5'),
    dot(8.5, 11),
    dot(15.5, 13),
    dot(19.5, 5),
    dot(4.5, 19),
  ],
  'milky-way-band': (p) => [
    path('M2.5 13.5C7 14 13.5 8 15.5 2.5'),
    path('M8.5 21.5C10.5 16 17 10 21.5 10.5'),
    dot(12, 12.5),
    dot(9.5, 16),
    dot(15, 9.5),
    dot(5.5, 6),
    dot(18, 18.5),
    round(9.5, 5, 1, p),
  ],
  'meteor-shower': () => [
    path('M6 14.5Q6.5 17 9 17.5Q6.5 18 6 20.5Q5.5 18 3 17.5Q5.5 17 6 14.5Z'),
    path('M17.5 14Q17.9 16.1 20 16.5Q17.9 16.9 17.5 19Q17.1 16.9 15 16.5Q17.1 16.1 17.5 14Z'),
    path('M13 8Q13.4 10.1 15.5 10.5Q13.4 10.9 13 13Q12.6 10.9 10.5 10.5Q12.6 10.1 13 8Z'),
    path('M6.5 12L12.5 3.5'),
    path('M15.5 7L18.5 3'),
    path('M19 12L21.5 8.5'),
  ],
  'fireball-bolide': (p) => [
    poly(
      [
        [8.5, 9],
        [10.5, 12.5],
        [14.5, 11.5],
        [13, 15.5],
        [16.5, 18],
        [12, 18],
        [11, 21.5],
        [8, 18.5],
        [3.5, 20],
        [5, 16],
        [2.5, 13],
        [6.5, 13],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 9.5L18.5 3'),
    path('M15.5 12.5L21 7'),
    path('M7.5 7L11.5 3'),
    round(9.5, 15.5, 1.5, p),
  ],
  'impact-crater': () => [
    path('M2.5 19L5 19C6.5 19 7 15 9 15.5S9.5 20 12 20S13 15.5 15 15.5S17.5 19 19 19L21.5 19'),
    path('M12 4L12 12'),
    path('M5 8L8.5 12'),
    path('M19 8L15.5 12'),
    dot(8, 5),
    dot(16, 5),
  ],
  sunspot: (p) => [
    round(12, 12, 7, p),
    path('M8 10C8.8 8.5 11 8.2 12 9.3S12 12.1 10.2 12.3S7.2 11.5 8 10Z'),
    round(14.5, 14.5, 1, p),
    path(
      'M12 2.5L12 3.8M12 20.2L12 21.5M2.5 12L3.8 12M20.2 12L21.5 12M5.3 5.3L6.2 6.2M17.8 17.8L18.7 18.7M18.7 5.3L17.8 6.2M6.2 17.8L5.3 18.7',
    ),
  ],
  'solar-prominence': () => [
    path('M2.5 8.5C9.4 8.5 15 14.1 15 21'),
    path('M6.42 9.13C7 1 21.5 1.5 21 11C20.8 16 17.5 17 14.09 16.32'),
    path('M9.76 10.5C10.5 6 17.5 5.5 17.2 10.5C17 13 15 13.5 12.26 13.19'),
  ],
  'solar-wind': (p) => [
    round(5.5, 12, 3, p),
    path('M5.5 6.5L5.5 4M5.5 17.5L5.5 20M9.5 8.5L11 7M9.5 15.5L11 17'),
    path('M12.5 9C14 7 15.5 11 17 9S20 7.5 21.5 8'),
    path('M12 12.5C13.5 10.5 15 14.5 16.5 12.5S20 11 21.5 12'),
    path('M12.5 16C14 14 15.5 18 17 16S20 14.5 21.5 15'),
  ],
  magnetosphere: (p) => [
    round(9, 12, 2.5, p),
    path('M9 9.5C7 5.5 2.5 7.5 2.5 12S7 18.5 9 14.5'),
    path('M2.5 4.5C8 2.5 13 4 15.5 7S19 9.5 21.5 9.5'),
    path('M2.5 19.5C8 21.5 13 20 15.5 17S19 14.5 21.5 14.5'),
    path('M11.32 11C13.82 9.8 17.32 9.8 21.32 11.2M11.32 13C13.82 14.2 17.32 14.2 21.32 12.8'),
  ],
  analemma: (p) => [
    path('M10.45 5.77C9 7.4 10 9.2 12 11C7 15 7.5 18 12 18S17 15 12 11C14 9.2 15 7.4 13.55 5.77'),
    round(12, 4.5, 2, p),
    path('M2.5 21.5L21.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'galaxy-collision': P(6, ['merge'], lift([0, 2], [9.74, 8.83], 1)),
  'milky-way-band': P(8, ['shimmer'], pop(7, [9.5, 5], 0.2)),
  'meteor-shower': P(6, ['fall'], lift(ALL, [12.25, 11.75], 1)),
  'fireball-bolide': P(5, ['blaze'], pop([0, 4], [9.5, 15.5], 0.1)),
  'impact-crater': P(6, ['impact'], pop([1, 2, 3, 4, 5], [12, 12], 0.12)),
  sunspot: P(4, ['pulse'], pop([1, 2], [11, 12], 0.12)),
  'solar-prominence': P(3, ['flicker'], pop([1, 2], [12, 11.5], 0.06)),
  'solar-wind': P(5, ['blow'], lift([2, 3, 4], [16.75, 12.07], 1)),
  magnetosphere: P(5, ['shield'], pop([2, 3], [9, 12], 0.05)),
  analemma: P(3, ['trace'], pop(1, [12, 4.4], 0.2)),
}
