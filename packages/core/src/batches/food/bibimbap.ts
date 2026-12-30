// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  bibimbap: 'food',
  kimbap: 'food',
  'kimchi-jar': 'food',
  tteokbokki: 'food',
  'korean-fried-chicken': 'food',
}

export const recipes: Record<string, Recipe> = {
  bibimbap: (p) => [
    path('M2.5 11L21.5 11C21.5 16 17.5 20 12 20S2.5 16 2.5 11Z'),
    path('M4.5 11C5.5 7 8.5 4.5 12 4.5S18.5 7 19.5 11'),
    round(12, 8.5, 2, p),
    path('M7.5 11L10.14 9.24'),
    path('M16.5 11L13.86 9.24'),
    path('M12 6.5L12 4.5'),
  ],
  kimbap: (p) => [
    path(
      'M8.66 9.61C12.1 9.61 14.87 11.71 14.87 14.39S12.1 19.16 8.66 19.16S2.45 17.06 2.45 14.39S5.22 9.61 8.66 9.61zM2.45 14.39L2.45 16.78C2.45 19.45 5.22 21.55 8.66 21.55S14.87 19.45 14.87 16.78L14.87 14.39',
    ),
    path(
      'M9.61 9.61C9.13 5.79 12 2.45 15.34 2.45S21.55 4.55 21.55 7.23S18.78 12 14.16 12.15M21.55 7.23L21.55 9.61C21.55 12 19.16 13.91 14.87 14.22',
    ),
    poly(
      [
        [5, 13],
        [9, 12],
        [8.5, 16],
      ],
      [0.6, 0.6, 0.6],
      p,
    ),
    rect(10, 14, 3, 2.5, R(0.8, p, 1.25)),
    path('M8.76 12.41L12.5 12.5'),
    path('M14.5 7.5L16.5 4.5M18 6.5Q19.5 7 19 8.5'),
  ],
  'kimchi-jar': (p) => [
    rect(3.5, 6.5, 17, 14.5, R(3.5, p, 7.25)),
    rect(5.5, 3.5, 13, 3, R(1.5, p, 1.5)),
    pline(
      [
        [18.5, 5],
        [21, 7],
        [21, 10],
        [20.5, 10],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path(
      'M7.5 11.5C9.7 10.3 12.5 11.2 13 13.7C13.5 15.7 14.8 17.2 17 17.5C14 19.7 8.2 19.3 7.2 15C6.8 13.5 6.7 12.3 7.5 11.5Z',
    ),
    path('M8.45 11.12C8.5 9.9 9.5 9.1 11 9.1'),
  ],
  tteokbokki: () => [
    path('M2.5 11.5L21.5 11.5C20.7 15.5 18.5 18.5 15.5 18.5L8.5 18.5C5.5 18.5 3.3 15.5 2.5 11.5Z'),
    path('M5 11.5L8.5 6.5C9.5 5.3 11.5 6.7 10.5 8L8 11.5'),
    path('M11 11.5L14.5 6C15.5 4.7 17.5 6 16.6 7.4L14 11.5'),
    path('M17 11.5L18.8 8.8C19.8 7.8 21.3 9 20.5 10.3L19.7 11.5'),
  ],
  'korean-fried-chicken': () => [
    path(
      'M13.5 3C17.5 3 21 6 21 10C21 14.5 17 16.5 14 16C12 15.7 11 16 10 17L7.5 15C8.5 14 8.8 13 8.5 11C8 7 9.5 3 13.5 3Z',
    ),
    path('M7.5 15L5.5 17C4.5 16.5 3 17 3 18.5S4 20 4.5 20C4.5 20.5 5 21.5 6.2 21.5S8.2 20 7.5 19L9.7 16.76'),
    dot(13.5, 7),
    dot(17, 9.5),
    dot(13, 11.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  bibimbap: P(6, ['toss'], pop([1, 2, 3, 4, 5], [12, 11], 0.1)),
  kimbap: P(6, ['bounce'], pop(ALL, [12, 12], 0.08)),
  'kimchi-jar': P(5, ['wobble'], swing(ALL, [12.25, 21], 5)),
  tteokbokki: P(4, ['toss'], lift([1, 2, 3], [12.86, 8.48], 1)),
  'korean-fried-chicken': P(5, ['bounce'], lift(ALL, [12, 12.25], 1)),
}
