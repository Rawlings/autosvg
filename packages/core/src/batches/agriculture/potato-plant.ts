// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'potato-plant': 'agriculture',
  'grape-vine': 'agriculture',
  'seedling-plug': 'agriculture',
  'gate-latch': 'agriculture',
}

export const recipes: Record<string, Recipe> = {
  'potato-plant': () => [
    path('M2.5 11.5L21.5 11.5'),
    path('M12 11.5L12 7.5C9 8 7.5 6.5 7.5 4C10.5 4 12 5.5 12 7.5C12 5.5 13.5 4 16.5 4C16.5 6.5 15 8 12 7.5'),
    path('M7.5 14.5C9.5 14.5 11 15.8 11 17.5S9.5 21 7 21S3.5 19.3 3.5 17.7S5.5 14.5 7.5 14.5Z'),
    path('M16.5 14C18.5 14 20.5 15.5 20.5 17.5S19 20.5 17 20.5S13.5 19.2 13.5 17.5S14.5 14 16.5 14Z'),
    path('M12 11.5L12 14L10.5 16M12 14L13.74 16.08'),
    path('M6.5 17.5L6.51 17.5ZM17.5 17L17.51 17Z'),
  ],
  'grape-vine': (p) => [
    path('M4 19.5C6 16.5 2.5 14.5 4 10.5S7 5 10 4.5L20 4.5'),
    round(13, 10, 2, p),
    round(17, 10, 2, p),
    round(15, 13.5, 2, p),
    path('M15 4.5L15 8.59'),
    path('M8 5.3C7.5 7.8 8.5 9.3 10.5 10.3C11.5 8.3 11 6.3 8 5.3Z'),
  ],
  'seedling-plug': (p) => [
    poly(
      [
        [7, 11],
        [17, 11],
        [13.5, 21],
        [10.5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 11L12 7'),
    path('M12 7.5C8.5 8 6.5 6.5 6.5 3C10 3 12 4.5 12 7.5Z'),
    path('M12 7.5C15.5 8 17.5 6.5 17.5 3C14 3 12 4.5 12 7.5Z'),
    path('M10.5 14L10.51 14ZM13.5 15L13.51 15ZM11.8 17.5L11.81 17.5Z'),
  ],
  'gate-latch': (p) => [
    rect(2.5, 12.5, 14.5, 4, R(1, p, 2)),
    path('M5.5 10L5.5 19M13.5 10L13.5 19'),
    path('M9.5 12.5L9.5 8.5'),
    round(9.5, 7, 1.5, p),
    path('M19 10.5L21.5 10.5L21.5 18.5L19 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'potato-plant': P(6, ['swing'], swing(1, [12, 11.5], 6)),
  'grape-vine': P(6, ['swing'], swing([1, 2, 3, 4], [15, 4.5], 8)),
  'seedling-plug': P(5, ['swing'], swing([1, 2, 3], [12, 11], 8)),
  'gate-latch': P(5, ['press'], press([0, 2, 3], [2.5, 11], 1.5)),
}
