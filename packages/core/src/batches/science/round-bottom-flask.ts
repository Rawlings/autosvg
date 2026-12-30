// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'round-bottom-flask': 'science',
  'volumetric-flask': 'science',
  'graduated-cylinder': 'science',
  burette: 'science',
  'separatory-funnel': 'science',
  'buchner-funnel': 'science',
  'filter-flask': 'science',
  'condenser-coil': 'science',
  'distillation-apparatus': 'science',
  retort: 'science',
}

export const recipes: Record<string, Recipe> = {
  'round-bottom-flask': () => [
    path('M8 2.5L16 2.5'),
    path(
      'M10 2.5L10 9.3C7.4 10.1 5.5 12.4 5.5 15.2C5.5 18.8 8.4 21.5 12 21.5S18.5 18.8 18.5 15.2C18.5 12.4 16.6 10.1 14 9.3L14 2.5',
    ),
    path('M5.5 15C7.7 14 9.8 14 12 15S16.3 16 18.5 15'),
  ],
  'volumetric-flask': (p) => [
    rect(9.5, 2.5, 5, 3, R(1, p, 1.5)),
    path(
      'M10.5 5.5L10.5 11.5C7.5 12.5 5.5 15 5.5 17.5C5.5 19.7 7 21.5 8.5 21.5L15.5 21.5C17 21.5 18.5 19.7 18.5 17.5C18.5 15 16.5 12.5 13.5 11.5L13.5 5.5',
    ),
    path('M10.5 8.5L13.5 8.5'),
    path('M5.53 17C7.9 16 9.9 16 12 17S16.1 18 18.47 17'),
  ],
  'graduated-cylinder': () => [
    path('M7 2.5L8.5 4L8.5 19.5L15.5 19.5L15.5 2.5'),
    path('M6 21.5L18 21.5'),
    path('M15.5 7.5L12 7.5M15.5 11.5L13 11.5M15.5 15.5L12 15.5'),
    path('M8.5 19.5L15.5 19.5'),
  ],
  burette: (p) => [
    rect(11, 2.5, 5, 13, R(1, p, 2.5)),
    path('M16 6L13.5 6M16 9L13.5 9M16 12L13.5 12'),
    path('M13.5 15.5L13.5 21.5'),
    path('M9.5 18.5L17.5 18.5'),
    round(8, 18.5, 1.5, p),
  ],
  'separatory-funnel': (p) => [
    rect(9.5, 2.5, 5, 3, R(1, p, 1.5)),
    path('M10.5 5.5L10.5 7C7.5 8 6 9.3 6 11C6 13 9 15.5 11 17L13 17C15 15.5 18 13 18 11C18 9.3 16.5 8 13.5 7L13.5 5.5'),
    path('M6.16 11.8L17.84 11.8'),
    path('M8.5 19L15.5 19'),
    path('M12 17L12 21.5'),
  ],
  'buchner-funnel': () => [
    path('M4.5 3.5L19.5 3.5L19.5 12L16.5 12L14 15.5L14 21.5L10 21.5L10 15.5L7.5 12L4.5 12Z'),
    path('M4.5 8.5L19.5 8.5'),
    dot(8.5, 10.5),
    dot(12, 10.5),
    dot(15.5, 10.5),
  ],
  'filter-flask': () => [
    path('M7 2.5L14.5 2.5'),
    path(
      'M8.5 2.5L8.5 8.5C8.5 9.2 8.4 9.5 8.1 10.1L4 18.5C3.3 19.9 4.3 21.5 5.8 21.5L17.2 21.5C18.7 21.5 19.7 19.9 19 18.5L14.9 10.1C14.6 9.5 14.5 9.2 14.5 8.5L14.5 8L20 8M20 5L14.5 5L14.5 2.5',
    ),
    path('M5.9 14.5C7.8 13.5 9.5 13.5 11.5 14.5S15.2 15.5 17.1 14.5'),
  ],
  'condenser-coil': (p) => [
    rect(7.5, 5, 9, 14, R(3, p, 4.5)),
    path('M12 2.5L12 5C15.5 6.5 15.5 7 12 8.5S8.5 10.5 12 12S15.5 14 12 15.5S8.5 17.5 12 19L12 21.5'),
    path('M16.5 8L21 8'),
    path('M3 16L7.5 16'),
  ],
  'distillation-apparatus': (p) => [
    round(7, 15.5, 4.5, p),
    path('M7 11L7 3.5L10 3.5L18 12L18 14'),
    path('M16.5 14L19.5 14L21.5 20.5L14.5 20.5Z'),
  ],
  retort: () => [
    path(
      'M8.5 21.5C5.5 21.5 3 19 3 16C3 11 7 7 11.5 7C17 7 19 11 21.5 20L20 20.5C18 14.5 16 12 14.5 12C15.5 17.5 12.5 21.5 8.5 21.5Z',
    ),
    path('M9.5 7.3L9.5 3.5L13.5 3.5L13.5 7.2'),
    path('M3.01 15.5C5.1 14.5 7 14.5 8.9 15.5S12.9 16.5 14.65 14.99'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'round-bottom-flask': P(3, ['swing'], swing(ALL, [12, 21.5], 8)),
  'volumetric-flask': P(4, ['swing'], swing(ALL, [12, 21.5], 8)),
  'graduated-cylinder': P(4, ['lift'], lift(ALL, [12, 21.5], 1)),
  burette: P(5, ['swing'], swing([3, 4], [13.5, 18.5], 20)),
  'separatory-funnel': P(5, ['swing'], swing(ALL, [12, 12], 8)),
  'buchner-funnel': P(5, ['rattle'], rattle(ALL, [12, 12.5], 0.8)),
  'filter-flask': P(3, ['swing'], swing(ALL, [11.89, 21.5], 8)),
  'condenser-coil': P(4, ['rattle'], rattle([2, 3], [12, 12], 0.8)),
  'distillation-apparatus': P(3, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  retort: P(3, ['swing'], swing(ALL, [12.25, 21.5], 7)),
}
