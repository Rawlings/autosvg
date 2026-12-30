// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'temple-bell': 'holidays',
  kalash: 'holidays',
  'conch-shell': 'holidays',
  'prayer-wheel': 'holidays',
  stupa: 'holidays',
  'dharma-wheel': 'holidays',
  'buddha-statue': 'holidays',
  'bodhi-leaf': 'holidays',
  'singing-gong': 'holidays',
  khanda: 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'temple-bell': (p) => [
    round(12, 5, 1.5, p),
    path('M6 20.5L6 12.5C6 9 8.7 6.5 12 6.5S18 9 18 12.5L18 20.5Z'),
    path('M4.5 20.5L19.5 20.5'),
    path('M6 12.5L18 12.5'),
    round(12, 16.5, 1.5, p),
  ],
  kalash: () => [
    path('M8.5 12C6 13 4.5 14.8 4.5 17C4.5 20 7.5 21.5 12 21.5S19.5 20 19.5 17C19.5 14.8 18 13 15.5 12'),
    path('M7 12L17 12'),
    path('M9.5 12C9 8.5 10.3 5 12 3C13.7 5 15 8.5 14.5 12'),
    path('M8.5 12C8 9.5 6 7.5 3 7.5C3 10 5 12 7.5 12'),
    path('M15.5 12C16 9.5 18 7.5 21 7.5C21 10 19 12 16.5 12'),
  ],
  'conch-shell': () => [
    path(
      'M12 2.5C12.8 3.7 14.5 4 14.5 5.5C16 5.8 17.3 6.7 17.3 8.2C19.5 9.5 20 12 19 14.5C17.5 17.5 14.5 18 13 19C12 19.7 11.5 20.7 10.5 21.5C8.5 18.5 4.5 17 4.5 12.5C4.5 10.5 5.4 9 6.7 8.2C6.7 6.7 8 5.8 9.5 5.5C9.5 4 11.2 3.7 12 2.5Z',
    ),
    path('M9.5 5.5L14.5 5.5'),
    path('M6.7 8.2L17.3 8.2'),
    path('M15 8.2C10.5 10.5 10 15.5 13 19'),
  ],
  'prayer-wheel': (p) => [
    rect(4, 6, 11, 9, R(2, p, 4.5)),
    path('M9.5 2.5L9.5 6'),
    path('M9.5 15L9.5 21.5'),
    path('M4 10.5L15 10.5'),
    path('M15 9L18.5 12.5'),
    round(18.5, 14.5, 2, p),
  ],
  stupa: (p) => [
    path('M5.05 15.61C5 11 8 8.5 12 8.5S19 11 18.95 15.61'),
    rect(10, 6, 4, 2.5, 0),
    path('M12 2.5L12 6M10.5 4L13.5 4'),
    rect(4.5, 15.5, 15, 3, R(1, p, 1.5)),
    rect(2.5, 18.5, 19, 3, R(1, p, 1.5)),
  ],
  'dharma-wheel': (p) => [
    round(12, 12, 7, p),
    round(12, 12, 2, p),
    path(
      'M12 10L12 2.5M12 14L12 21.5M10 12L2.5 12M14 12L21.5 12M10.6 10.6L5.3 5.3M13.4 10.6L18.7 5.3M10.6 13.4L5.3 18.7M13.4 13.4L18.7 18.7',
    ),
  ],
  'buddha-statue': (p) => [
    round(12, 7, 3, p),
    path('M10.5 4.4C10.5 1.9 13.5 1.9 13.5 4.4'),
    path('M7.5 17C7.5 12.5 9.3 10 12 10S16.5 12.5 16.5 17'),
    path(
      'M3 19.5C3 17.7 5.5 16.5 7.5 17L12 18.5L16.5 17C18.5 16.5 21 17.7 21 19.5C21 20.8 19.5 21.5 18 21.5L6 21.5C4.5 21.5 3 20.8 3 19.5Z',
    ),
  ],
  'bodhi-leaf': () => [
    path(
      'M12 2.5C12 5 13.5 6 16 7S20.5 10 20.5 13S18 18 15.5 18C14 18 12.5 17.2 12 16C11.5 17.2 10 18 8.5 18C6 18 3.5 16 3.5 13S5.5 8 8 7S12 5 12 2.5Z',
    ),
    path('M12 8L12 21.5'),
    path('M12 13.5L15.5 11'),
    path('M12 13.5L8.5 11'),
  ],
  'singing-gong': (p) => [
    path('M3.5 11.5L17.5 11.5C17.5 15.5 14.7 18.5 10.5 18.5S3.5 15.5 3.5 11.5Z'),
    rect(5, 18.5, 11, 3, R(1.5, p, 1.5)),
    path('M15 9L17.5 6.5'),
    path('M17.5 6.5L20.5 3.5'),
    path('M7.5 8.5C9.3 7 11.7 7 13.5 8.5'),
  ],
  khanda: (p) => [
    round(12, 11, 4, p),
    path('M12 2.5L12 21.5'),
    path('M12 2.5L13.5 4.5L12 7L10.5 4.5Z'),
    path('M6 4C2.5 8 2.5 15 9 18.5L16 21.5'),
    path('M18 4C21.5 8 21.5 15 15 18.5L8 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'temple-bell': P(5, ['swing'], swing(ALL, [12, 3.5], 8)),
  kalash: P(5, ['lift'], lift(ALL, [12, 21.5], 1)),
  'conch-shell': P(4, ['swing'], swing(ALL, [10.5, 21.5], 7)),
  'prayer-wheel': P(6, ['swing'], swing([4, 5], [15, 9], 14)),
  stupa: P(5, ['pop'], pop([1, 2], [12, 8.5], 0.12)),
  'dharma-wheel': P(3, ['swing'], swing(ALL, [12, 12], 22)),
  'buddha-statue': P(4, ['pop'], pop([0, 1], [12, 10], 0.1)),
  'bodhi-leaf': P(4, ['swing'], swing(ALL, [12, 21.5], 7)),
  'singing-gong': P(5, ['pop'], pop(4, [10.5, 7.94], 0.2)),
  khanda: P(5, ['pop'], pop(0, [12, 11], 0.1)),
}
