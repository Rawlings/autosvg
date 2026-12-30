// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'motion-sensor': 'people',
  'security-gate': 'people',
  'gas-mask': 'people',
  'riot-shield': 'people',
  'rescue-helicopter': 'people',
  'avalanche-beacon': 'people',
  'rope-ladder': 'people',
}

export const recipes: Record<string, Recipe> = {
  'motion-sensor': (p) => [
    path('M2.5 6.5C6.5 6.5 8.5 9 8.5 12S6.5 17.5 2.5 17.5Z'),
    round(5, 12, 1.5, p),
    path('M11 9.5C12.2 11 12.2 13 11 14.5'),
    path('M13 7.5C15.2 10.2 15.2 13.8 13 16.5'),
    round(18.5, 6, 2, p),
    path('M18.5 10.5L18.5 14.5L16 20.5M18.5 14.5L21 17L21 20.5M16 13.5L18.5 10.5L21.5 13'),
  ],
  'security-gate': (p) => [
    path('M4 21L4 3'),
    rect(4, 11, 17, 3, R(0.5, p, 1.5)),
    path('M8 14L11 11'),
    path('M13 14L16 11'),
    round(4, 12.5, 1.5, p),
  ],
  'gas-mask': (p) => [
    path('M7.53 16.44C5.5 15 4.5 12.5 4.5 10C4.5 5.5 7.5 3 12 3S19.5 5.5 19.5 10C19.5 12.5 18.5 15 16.47 16.44'),
    round(9, 10, 2.5, p),
    round(15, 10, 2.5, p),
    round(12, 17, 4.5, p),
    path('M10 16L14 16'),
    path('M10 18L14 18'),
    pline(
      [
        [4.62, 8.5],
        [2.5, 8.5],
        [2.5, 13],
        [5, 13],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [19.38, 8.5],
        [21.5, 8.5],
        [21.5, 13],
        [19, 13],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'riot-shield': (p) => [
    path('M6.5 3.5C10.5 2 15.5 2 19.5 3.5L19.5 20.5C15.5 22 10.5 22 6.5 20.5Z'),
    rect(9.5, 6, 7, 4, R(1, p, 2)),
    rect(3.5, 12, 5.5, 3, R(1.4, p, 1.5)),
    rect(3.5, 15, 5.5, 3, R(1.4, p, 1.5)),
  ],
  'rescue-helicopter': () => [
    path('M6 10C6 8.5 7.5 7.5 10 7.5L13 7.5C17 7.5 19.5 10 19.5 12.5S17 17 14 17L11 17C8 17 6 13.5 6 10Z'),
    path('M3 4.5L21 4.5'),
    path('M12 4.5L12 7.5'),
    path('M6.12 11.48L2.5 8.5'),
    path('M7 20.5L20 20.5'),
    path('M12.5 17L12.5 20.5'),
    path('M12.5 10.5L12.5 14.5'),
    path('M10.5 12.5L14.5 12.5'),
  ],
  'avalanche-beacon': (p) => [
    rect(7, 10.5, 10, 10.5, R(2.5, p, 5)),
    round(12, 17, 2, p),
    path('M10 13L14 13'),
    path('M8.5 7C10.5 5 13.5 5 15.5 7'),
    path('M6 4.5C10 2 14 2 18 4.5'),
  ],
  'rope-ladder': () => [
    path('M8 3C6.5 7 9.5 8 8 12S9.5 17 8 21'),
    path('M16 3C14.5 7 17.5 8 16 12S17.5 17 16 21'),
    path('M7.86 7L15.86 7'),
    path('M8 12L16 12'),
    path('M8.14 17L16.14 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'motion-sensor': P(6, ['sense'], ...stagger([2, 3], { x: 1, y: 0 })),
  'security-gate': P(5, ['open'], swing([1, 2, 3], [4, 12.5], -30)),
  'gas-mask': P(8, ['breathe'], pop([3, 4, 5], [12, 12.5], 0.1)),
  'riot-shield': P(4, ['block'], lift(ALL, [11.5, 12], 1)),
  'rescue-helicopter': P(8, ['hover'], lift(ALL, [11.75, 12.5], 0.8)),
  'avalanche-beacon': P(5, ['ping'], ...stagger([3, 4], { x: 0, y: -0.6 })),
  'rope-ladder': P(5, ['sway'], swing(ALL, [12, 3], 6)),
}
