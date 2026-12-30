// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cycling-shorts': 'fashion',
  'sports-jersey': 'fashion',
  tracksuit: 'fashion',
  'yoga-pants': 'fashion',
  'tennis-skirt': 'fashion',
  'golf-glove': 'fashion',
  'swim-cap': 'fashion',
  'board-shorts': 'fashion',
  'hiking-sock': 'fashion',
  'trekking-pole': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'cycling-shorts': () => [
    path('M7 3.5L17 3.5L19.5 19.5L14 19.5L12 12L10 19.5L4.5 19.5Z'),
    path('M6.5 7L17.5 7'),
    path('M5 16.5L10.8 16.5'),
    path('M13.2 16.5L19 16.5'),
    path('M9.5 7C9.5 10 10.5 12 12 12S14.5 10 14.5 7'),
  ],
  'sports-jersey': (p) => [
    path('M8.5 3L3.5 5.5L2.5 10.5L6.5 11.3L6.5 21L17.5 21L17.5 11.3L21.5 10.5L20.5 5.5L15.5 3L12 7Z'),
    path('M9.5 11.5L9.5 17.5'),
    rect(12, 11.5, 3.5, 6, R(1.5, p, 1.75)),
  ],
  tracksuit: (p) => [
    path('M9.5 2.5L5.5 4L3.5 10L6.5 10L8 7L8 10L16 10L16 7L17.5 10L20.5 10L18.5 4L14.5 2.5L12 4Z'),
    path('M12 4L12 10'),
    poly(
      [
        [8.5, 12.5],
        [15.5, 12.5],
        [17, 21.5],
        [14, 21.5],
        [12, 15.5],
        [10, 21.5],
        [7, 21.5],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
  ],
  'yoga-pants': () => [
    path(
      'M7.5 2.5L16.5 2.5C17.3 6.5 17 9.5 16.3 12.5L15.5 21.5L13 21.5L12 10L11 21.5L8.5 21.5L7.7 12.5C7 9.5 6.7 6.5 7.5 2.5Z',
    ),
    path('M7.08 5.5C9.5 7.5 14.5 7.5 16.92 5.5'),
  ],
  'tennis-skirt': (p) => [
    rect(5, 8, 10, 3, R(1, p, 1.5)),
    path(
      'M5.29 10.71L2.5 19.5C3.7 21 5.5 21 6.5 19.5C7.7 21 9.5 21 10.5 19.5C11.5 21 13.3 21 14.5 19.5C15.3 20.5 16.5 21 17.5 20L14.71 10.71',
    ),
    path('M7.8 11L6.5 19.5'),
    path('M12.2 11L13.94 20.06'),
    round(18.5, 6, 3, p),
    path('M16.5 3.8C18 5 18 7 16.5 8.2'),
  ],
  'golf-glove': () => [
    path(
      'M7.5 14.5L7.5 5.5C7.5 4.5 8.1 4 9 4S10.5 4.5 10.5 5.5L10.5 11L10.5 4C10.5 3 11.1 2.5 12 2.5S13.5 3 13.5 4L13.5 11L13.5 5C13.5 4 14.1 3.5 15 3.5S16.5 4 16.5 5L16.5 11L16.5 7.5C16.5 6.5 17.1 6 18 6S19.5 6.5 19.5 7.5L19.5 14C19.5 16 19 17.5 17.5 18.5L17.5 21.5L10.5 21.5L10.5 18.5C9 17 7.5 15.5 6.5 17.5L4.3 14C3.7 13 4.1 12.2 4.9 11.9S6.5 12 7.5 14.5Z',
    ),
    path('M10.5 18.5L17.5 18.5'),
    dot(10.5, 14),
    dot(13.5, 14),
    dot(16.5, 14),
  ],
  'swim-cap': () => [
    path(
      'M4 14C4 7.5 7.5 3 12 3S20 7.5 20 14C20 15.8 18.2 16 17 15C15.5 13.7 14 13 12 13S8.5 13.7 7 15C5.8 16 4 15.8 4 14Z',
    ),
    path('M7 9.5C9.5 7 14.5 7 17 9.5'),
    path('M3 20C4.5 18.5 6 18.5 7.5 20S10.5 21.5 12 20S15 18.5 16.5 20S19.5 21.5 21 20'),
  ],
  'board-shorts': () => [
    path('M5.5 3.5L18.5 3.5L21 20L13.5 20L12 12L10.5 20L3 20Z'),
    path('M5.1 6.5L18.9 6.5'),
    path('M11 6.5L11 10M13 6.5L13 10'),
    path('M3.69 15.5C5.2 14.3 6.3 14.3 7.5 15.5S9.8 16.7 11.33 15.5'),
    path('M12.67 15.5C14.2 14.3 15.3 14.3 16.5 15.5S18.8 16.7 20.31 15.5'),
  ],
  'hiking-sock': () => [
    path(
      'M5.5 2.5L13 2.5L13 12.5L17.5 16C19.5 17.7 18.3 21.5 15.5 21.5C14.5 21.5 13.5 21.1 12.5 20.5L7 17C6 16.3 5.5 15 5.5 13.5Z',
    ),
    path('M5.5 6L13 6'),
    path('M5.5 9.5L13 9.5'),
    path('M5.5 14C7.7 13.8 9.7 15.5 9.23 18.42'),
  ],
  'trekking-pole': (p) => [
    poly(
      [
        [13.85, 8.72],
        [17.87, 2.99],
        [20.74, 4.99],
        [16.72, 10.73],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M15.5 9.8L4 21.5'),
    path('M18.59 3.61C14 2.5 10.5 6.5 13.5 10'),
    path('M10 13L12 15'),
    path('M3.8 17.8L8 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cycling-shorts': P(5, ['press'], press(ALL, [12, 3.5], 0.8)),
  'sports-jersey': P(3, ['lift'], lift(ALL, [12, 3], 1)),
  tracksuit: P(3, ['lift'], lift(ALL, [12, 21.5], 1)),
  'yoga-pants': P(2, ['press'], press(ALL, [12, 2.5], 0.8)),
  'tennis-skirt': P(6, ['lift'], lift([4, 5], [18.5, 6], 1.2)),
  'golf-glove': P(5, ['swing'], swing(ALL, [13.5, 21.5], 7)),
  'swim-cap': P(3, ['lift'], lift([0, 1], [12, 15.6], 1)),
  'board-shorts': P(5, ['press'], press(ALL, [12, 3.5], 0.8)),
  'hiking-sock': P(4, ['swing'], swing(ALL, [9, 2.5], 8)),
  'trekking-pole': P(5, ['swing'], swing(ALL, [18, 5], 6)),
}
