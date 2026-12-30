// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, rattle } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ultrasound-therapy-wand': 'health',
  'hydrotherapy-tub': 'health',
  'paraffin-wax-bath': 'health',
  'compression-boot': 'health',
  'infrared-lamp': 'health',
  'massage-roller-stick': 'health',
}

export const recipes: Record<string, Recipe> = {
  'ultrasound-therapy-wand': (p) => [
    poly(
      [
        [13.32, 3.47],
        [17.42, 6.34],
        [11.39, 14.94],
        [7.3, 12.07],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    poly(
      [
        [6.79, 11.23],
        [14.16, 16.39],
        [12.15, 19.26],
        [4.78, 14.09],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M15.37 4.9C17 2.5 20 3 21 5.5'),
    path('M4.5 18C4.5 19 5 20 6 20.5M2.8 19C2.8 20.5 3.5 21.3 5 21.5'),
  ],
  'hydrotherapy-tub': (p) => [
    path('M3 10H21V16C21 18 19.5 19.5 17.5 19.5H6.5C4.5 19.5 3 18 3 16Z'),
    path('M3 13.5C5 12 7 15 9 13.5S13 12 15 13.5S19 15 21 13.5'),
    path('M7 19.5L6 21.5'),
    path('M17 19.5L18 21.5'),
    round(9, 7, 1.5, p),
    round(14.5, 5, 2, p),
  ],
  'paraffin-wax-bath': (p) => [
    rect(2.5, 15, 19, 6.5, R(2.5, p, 3.25)),
    path('M2.5 18.3C5 17.1 7 19.5 9.5 18.3S14 17.1 16.5 18.3S19.5 19.1 21.5 18.3'),
    path(
      'M9 15V12.5L6.5 10C5.5 8.8 7 7.5 8.2 8.5L9 9.3V4.5C9 3.2 11 3.2 11 4.5V8.5V3.5C11 2.2 13 2.2 13 3.5V8.5V4C13 2.7 15 2.7 15 4V9V6C15 4.7 17 4.7 17 6V11C17 12.5 16 13 15.5 15',
    ),
  ],
  'compression-boot': () => [
    path('M7 2.5H15L14 14.5L19 16C21.5 17 21.5 20.5 19 20.5H9C7.5 20.5 7 19.5 7.2 18Z'),
    path('M7.05 6.5L14.7 6.5M7.3 10.5L14.3 10.5M7.5 14.5L14 14.5'),
    path('M12 17.5L16 17.5'),
    path('M7 8.5C3 8.5 3 12 3.5 14.5S3 19 3 21.5'),
  ],
  'infrared-lamp': () => [
    path('M13.5 2.5C19.5 2.5 19.5 13.5 13.5 13.5Z'),
    path('M18 8H19.5V21.5M15.5 21.5H21.5'),
    path('M3 4.5C4.5 3 6 6 7.5 4.5S9 3.5 10 4.5'),
    path('M3 8C4.5 6.5 6 9.5 7.5 8S9 7 10 8'),
    path('M3 11.5C4.5 10 6 13 7.5 11.5S9 10.5 10 11.5'),
  ],
  'massage-roller-stick': (p) => [
    poly(
      [
        [2.81, 19.07],
        [6.34, 15.54],
        [8.82, 18.01],
        [5.28, 21.55],
      ],
      [1.7, 1.7, 1.7, 1.7],
      p,
    ),
    poly(
      [
        [5.64, 12.71],
        [7.76, 10.59],
        [13.41, 16.24],
        [11.29, 18.36],
      ],
      [1.4, 1.4, 1.4, 1.4],
      p,
    ),
    poly(
      [
        [8.11, 10.23],
        [10.23, 8.11],
        [15.89, 13.77],
        [13.77, 15.89],
      ],
      [1.4, 1.4, 1.4, 1.4],
      p,
    ),
    poly(
      [
        [10.59, 7.76],
        [12.71, 5.64],
        [18.36, 11.29],
        [16.24, 13.41],
      ],
      [1.4, 1.4, 1.4, 1.4],
      p,
    ),
    poly(
      [
        [15.54, 6.34],
        [19.07, 2.81],
        [21.55, 5.28],
        [18.01, 8.82],
      ],
      [1.7, 1.7, 1.7, 1.7],
      p,
    ),
    path('M7.4 16.6L8.46 15.54M15.54 8.46L16.6 7.4'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ultrasound-therapy-wand': P(4, ['buzz'], rattle([0, 1], [10.9, 11.56], 0.8)),
  'hydrotherapy-tub': P(6, ['bubble'], lift([4, 5], [12, 5.75], 1.2)),
  'paraffin-wax-bath': P(3, ['dip'], lift(2, [11.59, 2.53], 1.2)),
  'compression-boot': P(4, ['pulse'], pop(1, [10.88, 10.5], 0.1)),
  'infrared-lamp': P(5, ['glow'], rattle([2, 3, 4], [6.5, 7.74], 0.8)),
  'massage-roller-stick': P(6, ['roll'], rattle([1, 2, 3], [12, 12], 0.8)),
}
