// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'eyeball-cross-section': 'medical',
  retina: 'medical',
  'slit-lamp': 'medical',
  phoropter: 'medical',
  'trial-lens-frame': 'medical',
  ophthalmoscope: 'medical',
}

export const recipes: Record<string, Recipe> = {
  'eyeball-cross-section': () => [
    path(
      'M6.5 6.5C8 4.5 10 3.5 12 3.5C16.5 3.5 20 7.3 20 12S16.5 20.5 12 20.5C10 20.5 8 19.5 6.5 17.5C4 16.5 2.5 14.5 2.5 12S4 7.5 6.5 6.5Z',
    ),
    path('M9 8.5C11.5 10 11.5 14 9 15.5C6.5 14 6.5 10 9 8.5Z'),
    path('M19.64 9.46L21.5 10M17.8 17.5L20.5 20.5'),
    path('M6.5 6.5L7.99 9.39'),
    path('M6.5 17.5L7.99 14.61'),
  ],
  retina: (p) => [
    round(12, 12, 9.5, p),
    round(15.5, 12, 2.5, p),
    path('M14 10C12 7 9.5 9 5.56 5.02'),
    path('M14 14C12 17 9.5 15 5.56 18.98'),
    dot(8.5, 12),
  ],
  'slit-lamp': (p) => [
    path('M7.5 3L6 3C4.5 3 4 4 4 5L4 19'),
    path('M4 12C4.5 14.5 8 14.5 8.5 12'),
    poly(
      [
        [12, 7],
        [19, 7],
        [19, 11.5],
        [12, 11.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M19 8L21.5 6.5'),
    path('M15.5 11.5L15.5 19'),
    rect(2.5, 19, 19, 2.5, R(1, p, 1.25)),
  ],
  phoropter: (p) => [
    round(7.5, 15, 5, p),
    round(16.5, 15, 5, p),
    round(7.5, 15.5, 1.5, p),
    round(16.5, 15.5, 1.5, p),
    path('M7.5 10L7.5 7.5L16.5 7.5L16.5 10M12 7.5L12 4'),
  ],
  'trial-lens-frame': (p) => [
    round(7, 12.5, 4.5, p),
    round(17, 12.5, 4.5, p),
    path('M11.5 12.5C11.5 10.5 12.5 10.5 12.5 12.5'),
    path('M2.5 12.5L2.5 6.5M21.5 12.5L21.5 6.5'),
    path('M7 8V5M5 5h4M17 8V5M15 5h4'),
    path('M7 17L7 19.5M17 17L17 19.5'),
  ],
  ophthalmoscope: (p) => [
    rect(7.5, 2.5, 9, 8.5, R(3.5, p, 4.25)),
    round(12, 6.5, 1.5, p),
    path('M12 11L12 13'),
    rect(9.5, 13, 5, 8.5, R(2, p, 2.5)),
    path('M9.5 16L14.5 16'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'eyeball-cross-section': P(5, ['swing'], swing(ALL, [12, 12], 5)),
  retina: P(5, ['pop'], pop(1, [15.5, 12], 0.15)),
  'slit-lamp': P(6, ['lift'], lift([2, 3], [16.75, 9], 1)),
  phoropter: P(5, ['swing'], swing(ALL, [12, 4], 5)),
  'trial-lens-frame': P(6, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
  ophthalmoscope: P(5, ['lift'], lift(ALL, [12, 12], 1)),
}
