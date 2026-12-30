// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  gazpacho: 'food',
  pintxo: 'food',
  croqueta: 'food',
  'custard-tart': 'food',
  'octopus-plate': 'food',
  'sardine-tin': 'food',
}

export const recipes: Record<string, Recipe> = {
  gazpacho: (p) => [
    path('M3 11L21 11C21 15 18 17.5 15 18.5L9 18.5C6 17.5 3 15 3 11Z'),
    path('M9 20.5L15 20.5'),
    round(8.5, 8, 3, p),
    path('M8.5 5L10 3.5'),
    path('M13 11C13 7 15 4.5 17.5 4S20.5 5 19 6S16 8.5 16 11'),
  ],
  pintxo: (p) => [
    rect(2.5, 16, 19, 5, R(2.5, p, 2.5)),
    path('M7 16c0-5 10-5 10 0'),
    round(12, 7, 2.5, p),
    path('M12 4.5L12 2.5'),
    path('M12 9.5L12 12.2'),
  ],
  croqueta: (p) => [
    rect(2.5, 11, 9.5, 6, R(3, p, 3)),
    rect(12, 11, 9.5, 6, R(3, p, 3)),
    rect(7, 5, 10, 6, R(3, p, 3)),
    path('M3 19.5L21 19.5'),
  ],
  'custard-tart': () => [
    path('M2.5 9C2.5 6.2 6.8 4.5 12 4.5S21.5 6.2 21.5 9S17.2 13.5 12 13.5S2.5 11.8 2.5 9Z'),
    path('M2.5 9L5.2 17.5C5.9 19.5 8.5 20.5 12 20.5S18.1 19.5 18.8 17.5L21.5 9'),
    path('M8 9C8 7.5 10.5 7 12 7.7S16.2 7.5 16.2 9S13.5 10.8 12 10.3S8 10.5 8 9Z'),
    path('M8 16L8.5 17.5'),
    path('M12 16.5L12 18'),
    path('M16 16L15.5 17.5'),
  ],
  'octopus-plate': () => [
    path('M7 10.5C5 7.5 5.5 2.5 12 2.5S19 7.5 17 10.5C18 11.5 20 13 21 11'),
    path(
      'M17 10.5C17.5 12.5 19 14 18 15S15 14.5 14.5 12.5C14.3 14.5 13.5 15.5 12 15.5S9.7 14.5 9.5 12.5C9 14.5 7 16 6 15S6.5 12.5 7 10.5C6 12.5 4 12 3 11',
    ),
    dot(10, 7),
    dot(14, 7),
    path('M3 18.5L21 18.5C20 20.5 18 21.5 16 21.5L8 21.5C6 21.5 4 20.5 3 18.5Z'),
  ],
  'sardine-tin': (p) => [
    rect(2.5, 8.5, 19, 11, R(3, p, 5.5)),
    path('M6 14C8 11 12 11 14.5 14C12 17 8 17 6 14Z'),
    path('M14.5 14L17.5 11.5L17.5 16.5Z'),
    dot(8.5, 13.5),
    path('M17 8.5L17.79 4.79'),
    round(18.5, 5.5, 1, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  gazpacho: P(5, ['bounce'], lift([2, 3, 4], [12.67, 11], 1)),
  pintxo: P(5, ['press'], press([2, 3, 4], [12, 7.35], 1)),
  croqueta: P(4, ['bounce'], lift(2, [12, 11], 1)),
  'custard-tart': P(6, ['pop'], pop(ALL, [12, 20.5], 0.08)),
  'octopus-plate': P(5, ['bounce'], lift([0, 1, 2, 3], [12, 15.5], 1)),
  'sardine-tin': P(6, ['swing'], swing([4, 5], [17, 8.5], 25)),
}
