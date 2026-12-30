// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  flagpole: 'office',
  'coat-of-arms': 'office',
  'mayor-chain': 'office',
  'census-clipboard': 'office',
  'driver-license': 'office',
  'birth-certificate': 'office',
  'residence-permit': 'office',
  'work-visa-stamp': 'office',
  'passport-control': 'office',
  'tax-stamp': 'office',
}

export const recipes: Record<string, Recipe> = {
  flagpole: (p) => [
    round(7.5, 4.5, 1.5, p),
    path('M7.5 6L7.5 21.5'),
    path('M7.5 7C10.5 5.5 12 8 14.5 8S18 7 20 7L20 14.5C18 14.5 17 15.5 14.5 15.5S10.5 13 7.5 14.5'),
    path('M4.5 21.5L10.5 21.5'),
  ],
  'coat-of-arms': (p) => [
    path('M6.5 9L17.5 9L17.5 14C17.5 17.5 14.7 19.5 12 21C9.3 19.5 6.5 17.5 6.5 14Z'),
    poly(
      [
        [7.5, 6],
        [7.5, 2.5],
        [9.75, 4.5],
        [12, 2.5],
        [14.25, 4.5],
        [16.5, 2.5],
        [16.5, 6],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 9L12 21'),
    path('M6.5 13.5L17.5 13.5'),
  ],
  'mayor-chain': (p) => [
    path('M3.5 3C3.5 11 7.5 15 12 15S20.5 11 20.5 3'),
    path('M8 3C8 7.5 9.8 10 12 10S16 7.5 16 3'),
    round(12, 18, 3, p),
  ],
  'census-clipboard': (p) => [
    rect(5, 5, 14, 16, R(2, p, 7)),
    rect(9, 3, 6, 4, R(1, p, 2)),
    round(12, 11.5, 2, p),
    path('M8.5 18L8.5 17.5C8.5 15.8 10 14.5 12 14.5S15.5 15.8 15.5 17.5L15.5 18'),
  ],
  'driver-license': (p) => [
    rect(2.5, 5, 19, 14, R(2, p, 7)),
    round(8, 10.5, 2, p),
    path('M5 16C5.3 14.5 6.5 13.5 8 13.5S10.7 14.5 11 16'),
    path('M14 9.5L18.5 9.5'),
    path('M14 12.5L18.5 12.5'),
    path('M14 15.5L16.5 15.5'),
  ],
  'birth-certificate': (p) => [
    rect(4.5, 3, 15, 18, R(2, p, 7.5)),
    path('M8 7L16 7'),
    path('M8 10L16 10'),
    path('M12 18.5L9.3 15.9C7.6 14.1 10.1 11.7 12 13.9C13.9 11.7 16.4 14.1 14.7 15.9Z'),
  ],
  'residence-permit': (p) => [
    rect(2.5, 5, 19, 14, R(2, p, 7)),
    poly(
      [
        [5.5, 11],
        [9, 8],
        [12.5, 11],
        [12.5, 16],
        [5.5, 16],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M15 10L18.5 10'),
    path('M15 14L18.5 14'),
  ],
  'work-visa-stamp': (p) => [
    round(12, 12, 9, p),
    rect(7.5, 10, 9, 7, R(1.5, p, 3.5)),
    path('M10 10L10 8.5A1.5 1.5 0 0 1 11.5 7L12.5 7A1.5 1.5 0 0 1 14 8.5L14 10'),
    path('M7.5 13L16.5 13'),
  ],
  'passport-control': (p) => [
    rect(3.5, 3, 12, 18, R(2, p, 6)),
    round(9.5, 9.5, 3.5, p),
    path('M9.5 6C7.7 8 7.7 11 9.5 13C11.3 11 11.3 8 9.5 6Z'),
    path('M7.5 17L11.5 17'),
    path('M15.5 12L20.79 12'),
    pline(
      [
        [18.5, 9.5],
        [21, 12],
        [18.5, 14.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'tax-stamp': (p) => [
    path(
      'M5 3L19 3L19 5.5C17.2 5.5 17.2 8.5 19 8.5L19 10.5C17.2 10.5 17.2 13.5 19 13.5L19 15.5C17.2 15.5 17.2 18.5 19 18.5L19 21L5 21L5 18.5C6.8 18.5 6.8 15.5 5 15.5L5 13.5C6.8 13.5 6.8 10.5 5 10.5L5 8.5C6.8 8.5 6.8 5.5 5 5.5Z',
    ),
    path('M9.5 15L14.5 9'),
    round(10, 9.5, 1, p),
    round(14.5, 15, 1, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  flagpole: P(4, ['wave'], swing(2, [7.5, 10.5], 5)),
  'coat-of-arms': P(4, ['pop'], pop(ALL, [12, 11.84], 0.08)),
  'mayor-chain': P(3, ['swing'], swing(2, [12, 15], 10)),
  'census-clipboard': P(4, ['press'], press(1, [12, 5], 1)),
  'driver-license': P(6, ['pop'], pop([1, 2], [8, 12.25], 0.1)),
  'birth-certificate': P(4, ['pulse'], pop(3, [12, 15.76], 0.15)),
  'residence-permit': P(4, ['pop'], pop(1, [9, 12.08], 0.15)),
  'work-visa-stamp': P(4, ['press'], press(ALL, [12, 12], 1)),
  'passport-control': P(6, ['press'], press([4, 5], [18.15, 12], 1)),
  'tax-stamp': P(4, ['pop'], pop([1, 2, 3], [12.25, 12.25], 0.15)),
}
