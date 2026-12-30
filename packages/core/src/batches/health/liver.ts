// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  liver: 'health',
  kidney: 'health',
  bladder: 'health',
  uterus: 'health',
  pregnancy: 'health',
  pacifier: 'health',
  toothpaste: 'health',
  'eye-chart': 'health',
}

export const recipes: Record<string, Recipe> = {
  liver: () => [
    path(
      'M2.5 11C2.5 7 5.5 5 10 5C14 5 16.5 6.3 19 6.5C21 6.7 22 7.7 21.5 9.2C20.5 12.5 16 12.8 13 14.5S9.2 19.5 6 19.5S2.5 15 2.5 11Z',
    ),
    path('M13.53 5.34C12.3 8.5 12.3 11.5 13 14.5'),
  ],
  kidney: () => [
    path(
      'M15 3C19 3 21.5 6.8 21.5 12S19 21 15 21C12 21 10 19.2 10 16.8C10 14.6 13 14.5 13 12S10 9.4 10 7.2C10 4.8 12 3 15 3Z',
    ),
    path('M12.35 10.27C10 10.5 7 10 2.5 10'),
    path('M12.35 13.73C8.5 14 6 15 6 18.5L6 21.5'),
  ],
  bladder: () => [
    path(
      'M12 8.5C16.5 8.5 19.5 10.7 19.5 14C19.5 17.5 16 18 14 19L14 21.5L10 21.5L10 19C8 18 4.5 17.5 4.5 14C4.5 10.7 7.5 8.5 12 8.5Z',
    ),
    path('M4.5 2.5C4.5 7 8 6 7.7 9.35'),
    path('M19.5 2.5C19.5 7 16 6 16.3 9.35'),
    path('M4.5 14C7 12.5 9.5 12.5 12 14S17 15.5 19.5 14'),
  ],
  uterus: (p) => [
    path('M8 6C10.5 5 13.5 5 16 6C16 10 13.5 12 13.5 14.5L13.5 19L10.5 19L10.5 14.5C10.5 12 8 10 8 6Z'),
    path('M8 6C6 4.5 4 4.5 3.5 7'),
    path('M16 6C18 4.5 20 4.5 20.5 7'),
    round(4.5, 10.5, 2, p),
    round(19.5, 10.5, 2, p),
  ],
  pregnancy: (p) => [
    round(10.5, 5, 2.5, p),
    path('M9.5 7.3C9.5 8.5 7 9.3 7 12C7 14 8 15 8 16.5S7.5 18.5 7.5 19.5L7.5 21.5'),
    path('M11.7 7.3C11.7 8.8 13.7 9.5 13.2 11.2C16 11.5 18 13.2 18 15.5S16 19 13 19L13 21.5'),
    path('M10.3 11C9.8 14 11 16.5 15 16.5'),
  ],
  pacifier: (p) => [
    path('M10.5 11L10.5 10C10.5 9 8.5 8 8.5 5.5C8.5 3.7 10 2.5 12 2.5S15.5 3.7 15.5 5.5C15.5 8 13.5 9 13.5 10L13.5 11'),
    path(
      'M12 11C16 11 21 10.7 21 13.2C21 15.5 18.7 16 16.7 15.5S13.8 14.5 12 14.5S9.3 15 7.3 15.5S3 15.5 3 13.2C3 10.7 8 11 12 11Z',
    ),
    round(12, 18, 3.5, p),
  ],
  toothpaste: (p) => [
    rect(3, 2.5, 11, 2.5, R(0.5, p, 1.25)),
    path('M4 5L5.5 16.5L11.5 16.5L13 5'),
    rect(6, 16.5, 5, 5, R(1, p, 2.5)),
    path('M19.5 9L19.5 21.5'),
    rect(18, 2.5, 3, 6.5, R(1, p, 1.5)),
    path('M18 3.5L15.5 3.5M18 5.8L15.5 5.8M18 8L15.5 8'),
  ],
  'eye-chart': (p) => [
    rect(5, 3, 14, 18, R(2, p, 7)),
    path('M14 6L10 6L10 11L14 11M10 8.5L13.5 8.5'),
    path('M8 14.5L10 14.5'),
    path('M14 14.5L16 14.5'),
    path('M8 17.5L16 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  liver: P(2, ['pop'], pop(ALL, [12.06, 12.25], 0.08)),
  kidney: P(3, ['pop'], pop(ALL, [12, 12.25], 0.08)),
  bladder: P(4, ['pop'], pop([0, 3], [12, 21.5], 0.1)),
  uterus: P(5, ['pop'], pop(ALL, [12, 11.99], 0.08)),
  pregnancy: P(4, ['pop'], pop(ALL, [7, 12], 0.08)),
  pacifier: P(3, ['swing'], swing(ALL, [12, 12], 8)),
  toothpaste: P(6, ['press'], press([0, 1, 2], [8.5, 21.5], 1)),
  'eye-chart': P(5, ['lift'], lift(ALL, [12, 12], 1)),
}
