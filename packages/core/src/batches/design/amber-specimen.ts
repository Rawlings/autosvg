// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'amber-specimen': 'design',
  'mineral-cluster': 'design',
  'insect-case': 'design',
  'taxidermy-mount': 'design',
  'mammoth-tusk': 'design',
  'display-case': 'design',
  plinth: 'design',
  'rope-stanchion': 'design',
  'exhibit-label': 'design',
  'art-crate': 'design',
}

export const recipes: Record<string, Recipe> = {
  'amber-specimen': () => [
    path('M12 2.5C15 6 19.5 10 19.5 14.5C19.5 19 16 21.5 12 21.5S4.5 19 4.5 14.5C4.5 10 9 6 12 2.5Z'),
    path('M12 10.5C13.3 10.5 14 11.7 14 14S13.3 17.5 12 17.5S10 16.3 10 14S10.7 10.5 12 10.5Z'),
    path('M10 13L7.5 11.5M14 13L16.5 11.5M10.1 15.5L7.5 17M13.9 15.5L16.5 17'),
    path('M12 8.5L12 10.5'),
  ],
  'mineral-cluster': () => [
    path('M9 20.5L9 6L12 2.5L15 6L15 20.5'),
    path('M9 11.5L5.5 9L4 12L6.5 20.5'),
    path('M15 12.5L18.5 10L20 13L17.5 20.5'),
    path('M3 20.5L21 20.5'),
    path('M12 6L12 15'),
  ],
  'insect-case': (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path(
      'M12 9C13 7 15.5 6 17 7S17.5 11 15 12C17 12.5 17 16 15 16.5S12.5 15 12 13C11.5 15 11 16.5 9 16.5S7 12.5 9 12C6.5 11 5.5 8 7 7S11 7 12 9Z',
    ),
    path('M12 6.5L12 16.5'),
    dot(12, 6),
  ],
  'taxidermy-mount': () => [
    path('M9.5 10C9.5 9 10.5 8.5 12 8.5S14.5 9 14.5 10L13.5 17C13.2 18.3 10.8 18.3 10.5 17Z'),
    path('M10 9C7 9 4.5 7 4.5 3M7.1 8.2L7.1 4.5'),
    path('M14 9C17 9 19.5 7 19.5 3M16.9 8.2L16.9 4.5'),
    path('M9.93 13L5 13C5 17.5 8 20.5 12 21.5C16 20.5 19 17.5 19 13L14.07 13'),
  ],
  'mammoth-tusk': () => [
    path('M4 19C2.5 10 9 3.5 20.5 3.5C13 6.5 9.5 12 9.5 19Z'),
    path('M4 19L9.5 19L9.5 21.5L4 21.5Z'),
    path('M5.5 12.5C7 13.5 9 14 10.35 13.45'),
  ],
  'display-case': (p) => [
    rect(5, 2.5, 14, 12, R(1, p, 6)),
    poly(
      [
        [9.5, 8.5],
        [11, 6.5],
        [13, 6.5],
        [14.5, 8.5],
        [12, 11.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M3 15L21 15'),
    path('M12 11.22L12 14.5'),
    path('M6 15L6 21.5M18 15L18 21.5'),
  ],
  plinth: (p) => [
    rect(4.5, 3.5, 15, 3, R(0.5, p, 1.5)),
    path('M7 6.5L7 17.5M17 6.5L17 17.5'),
    rect(5.5, 17.5, 13, 2, 0),
    rect(3.5, 19.5, 17, 2, 0),
    path('M12 9.5L12 14.5'),
  ],
  'rope-stanchion': (p) => [
    path('M5 7L5 20.5M19 7L19 20.5'),
    round(5, 5, 2, p),
    round(19, 5, 2, p),
    path('M5 9c2 5 12 5 14 0'),
    path('M2.5 20.5L7.5 20.5M16.5 20.5L21.5 20.5'),
  ],
  'exhibit-label': (p) => [
    rect(3, 5.5, 18, 13, R(2, p, 6.5)),
    path('M6.5 9.5L13 9.5'),
    path('M6.5 13L17.5 13M6.5 15.5L13.5 15.5'),
    dot(17.5, 9.5),
  ],
  'art-crate': (p) => [
    rect(3, 4, 18, 17, R(1, p, 8.5)),
    path('M3 8.5L21 8.5M3 16.5L21 16.5'),
    path('M6.5 8.5L17.5 16.5M17.5 8.5L6.5 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'amber-specimen': P(4, ['glint'], swing([1, 2, 3], [12, 14], 12)),
  'mineral-cluster': P(5, ['sparkle'], pop([0, 4], [12, 20.5], 0.08)),
  'insect-case': P(
    4,
    ['flutter'],
    on(1, [12, 11], wave(1, { n: 2, s: -0.1 })),
    on(3, [12, 11], pulse(1, { t: 0.3, w: 0.5, y: -0.8 })),
  ),
  'taxidermy-mount': P(4, ['mounted'], pop(0, [12, 17.97], 0.08)),
  'mammoth-tusk': P(3, ['curve'], swing(ALL, [6.75, 21.5], 6)),
  'display-case': P(5, ['glint'], pop(1, [12, 8.86], 0.2)),
  plinth: P(5, ['stand'], press(0, [12, 3.5], 1)),
  'rope-stanchion': P(
    5,
    ['sway'],
    on(3, [12, 9], wave(1, { n: 2, y: 1.2 })),
    on([1, 2], [12, 5], pulse(1, { t: 0.3, w: 0.5, s: 0.1 })),
  ),
  'exhibit-label': P(4, ['present'], pop(ALL, [12, 12], 0.06)),
  'art-crate': P(3, ['haul'], lift([0, 1, 2], [12, 21], 1.2)),
}
