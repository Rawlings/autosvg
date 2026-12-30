// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'corrosive-hazard': 'safety',
  'flammable-hazard': 'safety',
  'toxic-hazard': 'safety',
  'explosive-hazard': 'safety',
  'oxidizer-hazard': 'safety',
  'lab-apron': 'safety',
  'chemical-splash-goggles': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'corrosive-hazard': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 12],
        [12, 21.5],
        [2.5, 12],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M13.5 10.2L10 7.8L8.5 10L12 12.4'),
    dot(14.5, 12.5),
    path('M8 15L12 15L13.5 16.5L15 15L16 15'),
  ],
  'flammable-hazard': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 12],
        [12, 21.5],
        [2.5, 12],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path(
      'M12.5 6.5C13 8.5 15.5 9.5 15.5 12.3C15.5 14.3 14 15.5 12 15.5S8.5 14.3 8.5 12.3C8.5 11.1 9.1 10.3 9.8 9.7C9.9 10.7 10.4 11.3 11.1 11.5C10.7 9.5 11.1 7.8 12.5 6.5Z',
    ),
  ],
  'toxic-hazard': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 12],
        [12, 21.5],
        [2.5, 12],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path(
      'M10.5 13.5L10.5 12.5C9.2 12 8.5 11 8.5 9.7C8.5 8 10 6.75 12 6.75S15.5 8 15.5 9.7C15.5 11 14.8 12 13.5 12.5L13.5 13.5Z',
    ),
    dot(11, 10),
    dot(13, 10),
    path('M10 15.5L14 17.5'),
    path('M14 15.5L10 17.5'),
  ],
  'explosive-hazard': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 12],
        [12, 21.5],
        [2.5, 12],
      ],
      [2, 2, 2, 2],
      p,
    ),
    round(11.5, 13.5, 2, p),
    path('M14.3 10.7L15.5 9.5M11.5 9.5L11.5 7.5M15.5 13.5L17 13.5M8.7 10.7L7.8 9.8'),
  ],
  'oxidizer-hazard': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 12],
        [12, 21.5],
        [2.5, 12],
      ],
      [2, 2, 2, 2],
      p,
    ),
    round(12, 14, 2.5, p),
    path('M12 5.8C14 7.8 15 8.6 15 9.8C15 10.9 13.8 11.5 12 11.5S9 10.9 9 9.8C9 8.6 10.5 7.6 12 5.8Z'),
    path('M8.75 16L15.25 16'),
  ],
  'lab-apron': (p) => [
    path('M9 7L9 5.5C9 1.5 15 1.5 15 5.5L15 7'),
    path(
      'M8.5 7L15.5 7L16 11C16.8 12 18 12.5 19 12.5L19 20C19 20.6 18.6 21 18 21L6 21C5.4 21 5 20.6 5 20L5 12.5C6 12.5 7.2 12 8 11Z',
    ),
    path('M5 12.5L2.5 14.5'),
    path('M19 12.5L21.5 14.5'),
    rect(9, 14.5, 6, 3.5, R(1, p, 1.75)),
  ],
  'chemical-splash-goggles': () => [
    path(
      'M7 10.5L17 10.5C19 10.5 20 12 20 14L20 16C20 18.5 18.5 20.5 16 20.5C14 20.5 13.5 18 12 18S10 20.5 8 20.5C5.5 20.5 4 18.5 4 16L4 14C4 12 5 10.5 7 10.5Z',
    ),
    path('M2.5 14.5L4 14.5'),
    path('M20 14.5L21.5 14.5'),
    path('M17.5 4C18.5 5.2 19 5.9 19 6.5A1.5 1.5 0 0 1 16 6.5C16 5.9 16.5 5.2 17.5 4Z'),
    dot(12, 6),
    dot(8, 7),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'corrosive-hazard': P(4, ['lift'], lift(2, [14.5, 12.5], 1.2)),
  'flammable-hazard': P(2, ['flicker'], flicker(1, [12, 15.5])),
  'toxic-hazard': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'explosive-hazard': P(3, ['pop'], pop(2, [11.5, 13.5], 0.2)),
  'oxidizer-hazard': P(4, ['flicker'], flicker(2, [12, 11.5])),
  'lab-apron': P(5, ['swing'], swing(ALL, [12, 3], 6)),
  'chemical-splash-goggles': P(6, ['press'], press([0, 1, 2], [12, 15.5], 0.8)),
}
