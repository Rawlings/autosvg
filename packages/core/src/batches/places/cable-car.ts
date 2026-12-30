// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cable-car': 'places',
  funicular: 'places',
  rickshaw: 'places',
  'tuk-tuk': 'places',
  'horse-carriage': 'places',
  'gondola-boat': 'places',
}

export const recipes: Record<string, Recipe> = {
  'cable-car': (p) => [
    path('M2.5 6.5L21.5 2.5'),
    path('M12 4.5L12 9'),
    rect(5, 9, 14, 11.5, R(2.5, p, 5.75)),
    path('M5 14.5L19 14.5'),
    path('M12 9L12 14.5'),
  ],
  funicular: (p) => [
    poly(
      [
        [3, 8],
        [16, 3.5],
        [19, 4],
        [19, 11],
        [3, 16.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8.5 6.1L8.5 14.6'),
    path('M13.5 4.4L13.5 12.9'),
    path('M2.5 20.5L21.5 14'),
    round(6.5, 17, 1, p),
    round(15.5, 14, 1, p),
  ],
  rickshaw: (p) => [
    round(7.5, 16.5, 4, p),
    path('M3.5 12.5L3.5 4C8.5 3 12.5 6 12.5 12.5'),
    pline(
      [
        [3.5, 12.5],
        [13.5, 12.5],
        [16.5, 15.5],
        [21, 15.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M21 15.5L21 20.5'),
    dot(7.5, 16.5),
  ],
  'tuk-tuk': (p) => [
    path('M5 17L3.5 17L3.5 11.5C3.5 7 6 5 10 5L14 5C16 5 17 6 17.5 8L18.5 12C20.3 12.3 21 13.3 21 15L21 17L20.5 17'),
    path('M9 17L16.5 17'),
    pline(
      [
        [3.5, 11.5],
        [12, 11.5],
        [12, 5],
      ],
      [0, 1, 0],
      p,
    ),
    round(7, 17, 2, p),
    round(18.5, 17, 2, p),
  ],
  'horse-carriage': (p) => [
    path('M10.5 5c4 0 6.5 2 6.5 5s-2.5 5-6.5 5-6.5-2-6.5-5 2.5-5 6.5-5z'),
    rect(8, 7.5, 5, 4, R(1.5, p, 2)),
    path('M10.5 5L10.5 2.5'),
    pline(
      [
        [17, 10.5],
        [19, 13.5],
        [21.5, 13.5],
      ],
      [0, 1, 0],
      p,
    ),
    round(6.5, 17.5, 3.5, p),
    round(16, 18.5, 2.5, p),
  ],
  'gondola-boat': (p) => [
    path('M2.5 9C5 13 8 14 12 14S18 12 20 4.5C22 11 19 17.5 12 17.5S3.5 14 2.5 9z'),
    round(8, 4.5, 2, p),
    path('M8 6.5L8 13.49'),
    path('M8 8.5L13.02 13.95'),
    path('M3 20.8c1.5-.8 3-.8 4.5 0s3 .8 4.5 0 3-.8 4.5 0 3 .8 4.5 0'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cable-car': P(5, ['sway'], swing([1, 2, 3, 4], [12, 4.5], 6)),
  funicular: P(6, ['climb'], lift([0, 1, 2, 4, 5], [11, 10.77], 1)),
  rickshaw: P(5, ['roll'], rattle(ALL, [12.25, 20.5], 0.8)),
  'tuk-tuk': P(5, ['putter'], rattle(ALL, [12.25, 19], 0.8)),
  'horse-carriage': P(6, ['roll'], rattle(ALL, [12.25, 21], 0.8)),
  'gondola-boat': P(5, ['bob'], lift(ALL, [11.75, 11.95], 1)),
}
