// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'single-rose': 'holidays',
  corsage: 'holidays',
  'potted-flower': 'holidays',
  'heart-balloon': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'single-rose': () => [
    path(
      'M12 13.5C8.5 13.5 6 11.2 6 8C6 5 7.5 3 9.5 3C10.5 3 11.5 3.5 12 4.2C12.5 3.5 13.5 3 14.5 3C16.5 3 18 5 18 8C18 11.2 15.5 13.5 12 13.5Z',
    ),
    path('M6.15 6.43C7.5 9.5 9.5 10.5 12 10.5S15.8 8.9 15.5 7.3S13 5.3 12.3 6.8'),
    path('M12 13.5L12 21.5'),
    path('M12 19C11 16.5 8.5 15.5 6.5 16C7 18.5 9.5 20 12 19Z'),
    path('M12 17.5C13 15 15.5 14 17.5 14.5C17 17 14.5 18.5 12 17.5Z'),
  ],
  corsage: (p) => [
    path(
      'M12 3.5C13.5 2 16.5 3 16.5 5.5C19 5.5 20 8.5 18 10C20 11.5 19 14.5 16.5 14.5C16.5 17 13.5 18 12 16C10.5 18 7.5 17 7.5 14.5C5 14.5 4 11.5 6 10C4 8.5 5 5.5 7.5 5.5C7.5 3 10.5 2 12 3.5Z',
    ),
    round(12, 10, 2.5, p),
    path('M9 15.5C6 14 3 15 2.5 18.5C5.5 19.5 8.5 18.5 9 15.5Z'),
    path('M15 15.5C18 14 21 15 21.5 18.5C18.5 19.5 15.5 18.5 15 15.5Z'),
    path('M11.29 16.67L9.5 21.5M12.5 17L14.5 21.5'),
  ],
  'potted-flower': (p) => [
    path('M8.5 3.5L10.3 5.3L12 3L13.7 5.3L15.5 3.5L15.5 7C15.5 9 14 10.5 12 10.5S8.5 9 8.5 7Z'),
    path('M12 10.5L12 15'),
    path('M12 14C12 12 13.5 10.5 16 10.5C16 12.5 14.5 14 12 14Z'),
    poly(
      [
        [6, 15],
        [18, 15],
        [16.5, 21.5],
        [7.5, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'heart-balloon': () => [
    path(
      'M12 16C8 13.5 4.5 11 4.5 7.8C4.5 5.2 6.3 3 8.5 3C10.2 3 11.3 4 12 5.3C12.7 4 13.8 3 15.5 3C17.7 3 19.5 5.2 19.5 7.8C19.5 11 16 13.5 12 16Z',
    ),
    path('M12 16C10 18 14 19 12 21.5'),
    path('M8 6.8C8.3 6.1 8.8 5.8 9.5 5.6'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'single-rose': P(5, ['swing'], swing(ALL, [12, 21.5], 7)),
  corsage: P(5, ['pop'], pop([0, 1], [12, 9.93], 0.1)),
  'potted-flower': P(4, ['swing'], swing([0, 1, 2], [12, 15], 8)),
  'heart-balloon': P(3, ['swing'], swing(ALL, [12, 21.5], 8)),
}
