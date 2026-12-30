// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'start-light-gantry': 'sport',
  'race-circuit': 'sport',
  'monster-truck': 'sport',
  'demolition-car': 'sport',
  'riding-helmet': 'sport',
  'riding-boot': 'sport',
  'show-jump': 'sport',
  'jockey-cap': 'sport',
  spur: 'sport',
}

export const recipes: Record<string, Recipe> = {
  'start-light-gantry': (p) => [
    rect(2.5, 4.5, 19, 7, R(2, p, 3.5)),
    dot(7, 8),
    dot(12, 8),
    dot(17, 8),
    path('M5 11.5L5 20'),
    path('M19 11.5L19 20'),
  ],
  'race-circuit': () => [
    path(
      'M7 3.5C10 3.5 10 7.5 13.5 7.5S16.5 3.5 18.5 3.5S21.5 5.5 21.5 8.5L21.5 15.5C21.5 18.5 19.5 20.5 16.5 20.5L7.5 20.5C4.5 20.5 2.5 18.5 2.5 15.5L2.5 8.5C2.5 5.5 4 3.5 7 3.5Z',
    ),
    path(
      'M7 7.5C9 7.5 10 11.5 13.5 11.5C15.5 11.5 17 10 18 9L18 15C18 16 17.5 16.5 16.5 16.5L7.5 16.5C6.5 16.5 6 16 6 15L6 9C6 8 6.5 7.5 7 7.5Z',
    ),
    path('M2.5 12L6 12'),
  ],
  'monster-truck': (p) => [
    round(6.5, 17.5, 4, p),
    round(17.5, 17.5, 4, p),
    round(6.5, 17.5, 1, p),
    round(17.5, 17.5, 1, p),
    path('M2.5 11.5L2.5 8L8 8L10 3.5L15 3.5L16.5 8L21.5 8L21.5 11.5Z'),
  ],
  'demolition-car': (p) => [
    path('M2.5 17L2.5 13L4.5 12L7 7L15 7L17 12L20 11.5L19 14L21.5 15.5L21.5 17Z'),
    round(7, 17.5, 2.5, p),
    round(16.5, 17.5, 2.5, p),
    path('M18 3L17.5 7'),
    path('M22 6L19.5 9'),
  ],
  'riding-helmet': (p) => [
    path('M3.5 13.5C3.5 7.5 7 4 12 4S19.5 7.5 19.5 12.5L21.5 13.5Z'),
    path('M7.5 13.5C7.5 18.5 9.5 20.5 12 20.5S15.5 18.5 15.5 13.5'),
    round(12, 3.5, 1, p),
  ],
  'riding-boot': () => [
    path('M5.5 3L13 3L12.5 14C12.5 15.5 13.5 16 15 16.5C18 17.5 19 18.5 19 20.5L19 21.5L6 21.5L6 19.5L5.5 19.5Z'),
    path('M5.5 6L12.86 6'),
  ],
  'show-jump': (p) => [
    path('M4 20.5L4 5'),
    path('M20 20.5L20 5'),
    rect(4, 8, 16, 3, 0),
    rect(4, 14.5, 16, 3, 0),
    path('M10 8L12 11M12 14.5L14 17.5'),
    path('M2 20.5L6 20.5M18 20.5L22 20.5'),
    round(4, 4, 1, p),
    round(20, 4, 1, p),
  ],
  'jockey-cap': (p) => [
    path('M3 18C3 11 6.5 7.5 11 7.5S19 11 19 16L21.5 18C21.5 19 20.5 19.5 19 19.5C13 17.5 8 17.5 3 18Z'),
    round(11, 6, 1.5, p),
    path('M11 7.5C8.5 10 7.5 13.5 7.5 17.73'),
    path('M11 7.5C13.5 10 15 13.5 14.92 18.4'),
  ],
  spur: () => [
    path('M6 3.5L6 8.5C6 12.5 8.5 14.5 12 14.5S18 12.5 18 8.5L18 3.5'),
    path('M12 14.5L12 16.5'),
    path('M12 16.5L12 21'),
    path('M9.8 17.3L14.2 20.2'),
    path('M9.8 20.2L14.2 17.3'),
    path('M6 7L18 7'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'start-light-gantry': P(6, ['rattle'], rattle(ALL, [12, 4.5], 0.8)),
  'race-circuit': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  'monster-truck': P(5, ['rattle'], rattle(ALL, [12, 12.5], 1)),
  'demolition-car': P(5, ['rattle'], rattle(ALL, [12.25, 11.5], 1)),
  'riding-helmet': P(3, ['lift'], lift(ALL, [12.5, 20.5], 1)),
  'riding-boot': P(2, ['swing'], swing(ALL, [12.25, 21.5], 8)),
  'show-jump': P(8, ['lift'], lift([2, 4], [12, 12.75], 1.2)),
  'jockey-cap': P(4, ['lift'], lift(ALL, [12.25, 19.5], 1)),
  spur: P(6, ['swing'], swing([2, 3, 4], [12, 18.7], 45)),
}
