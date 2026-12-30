// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hair-ribbon': 'fashion',
  turban: 'fashion',
  hijab: 'fashion',
  tiara: 'fashion',
  bandana: 'fashion',
  neckerchief: 'fashion',
  'bolo-tie': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'hair-ribbon': (p) => [
    path('M10 8.5C7 4 3 3.5 3 8S7 13.5 10 11.5'),
    path('M14 8.5C17 4 21 3.5 21 8S17 13.5 14 11.5'),
    rect(10, 7.5, 4, 5, R(1.5, p, 2)),
    path('M10.67 12.25L7.5 19.5'),
    path('M13.33 12.25L16.5 19.5'),
  ],
  turban: (p) => [
    path('M4 17.5C2.5 11.5 4.5 7 8.5 5.5C10.5 4 13.5 4 15.5 5.5C19.5 7 21.5 11.5 20 17.5C16 20 8 20 4 17.5Z'),
    path('M3.81 16.64C8.5 15 11 12.5 12 10C13 12.5 15.5 15 20.19 16.64'),
    path('M4.24 9.69C8 10 10.5 9 12 6.5'),
    round(12, 8.5, 2, p),
  ],
  hijab: () => [
    path(
      'M12 3C7.5 3 5 6.5 5 11C5 15 4.5 18 2.5 20.5C7 21.5 17 21.5 21.5 20.5C19.5 18 19 15 19 11C19 6.5 16.5 3 12 3Z',
    ),
    path('M12 6.5C9.8 6.5 8.5 8.5 8.5 11C8.5 14 10.3 16 12 16S15.5 14 15.5 11C15.5 8.5 14.2 6.5 12 6.5Z'),
    path('M9.75 14.79C10.5 18 14 19 18 17.5'),
  ],
  tiara: () => [
    path(
      'M3 18C3.5 12.5 6.5 11 8.5 13C9 9 10.5 6.5 12 5C13.5 6.5 15 9 15.5 13C17.5 11 20.5 12.5 21 18C15 15.5 9 15.5 3 18Z',
    ),
    dot(12, 11.5),
  ],
  bandana: () => [
    path('M4 6C9 9 15 9 20 6L13 19.5C12.5 20.5 11.5 20.5 11 19.5Z'),
    path('M4 6L2.5 3.5'),
    path('M20 6L21.5 3.5'),
    dot(9.5, 11),
    dot(14.5, 11),
    dot(12, 14.5),
  ],
  neckerchief: (p) => [
    path('M4 3.5C8 6.5 16 6.5 20 3.5C19 9 15 12 13.66 12.89'),
    path('M4 3.5C5 9 9 12 10.34 12.89'),
    round(12, 14, 2, p),
    poly(
      [
        [11, 16],
        [7, 20],
        [9.5, 21],
      ],
      [1, 1, 1],
      p,
    ),
    poly(
      [
        [13, 16],
        [17, 20],
        [14.5, 21],
      ],
      [1, 1, 1],
      p,
    ),
  ],
  'bolo-tie': (p) => [
    path('M5 3C6 7.5 8.5 9 9.81 9.27'),
    path('M19 3C18 7.5 15.5 9 14.19 9.27'),
    round(12, 12, 3.5, p),
    dot(12, 12),
    path('M10.5 15.2L9 20'),
    path('M13.5 15.2L15 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hair-ribbon': P(5, ['swing'], swing(ALL, [12, 12.18], 5)),
  turban: P(4, ['bounce'], lift(ALL, [12, 19.38], 1)),
  hijab: P(3, ['swing'], swing(ALL, [12, 3], 3)),
  tiara: P(2, ['pop'], pop(1, [12, 11.5], 0.2)),
  bandana: P(6, ['swing'], swing(ALL, [12, 3.5], 5)),
  neckerchief: P(5, ['swing'], swing([2, 3, 4], [12, 14], 6)),
  'bolo-tie': P(6, ['swing'], swing([4, 5], [12, 15], 6)),
}
