// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  slackline: 'sport',
  'orienteering-flag': 'sport',
  'geocache-box': 'sport',
  'fly-rod': 'sport',
  'fishing-reel': 'sport',
  'fishing-lure': 'sport',
  'fly-fishing-fly': 'sport',
  gaff: 'sport',
}

export const recipes: Record<string, Recipe> = {
  slackline: (p) => [
    path('M3 11L3 21.5'),
    path('M21 11L21 21.5'),
    path('M3 16C7.5 18.5 16.5 18.5 21 16'),
    round(12, 4.5, 2, p),
    path('M6 8c2 2 4 2 6 2s4 0 6-2'),
    path('M12 10L12 14L10 17.8M12 14L14 17.8'),
  ],
  'orienteering-flag': (p) => [
    rect(5, 7, 14, 14, R(1, p, 7)),
    path('M5.29 20.71L18.71 7.29'),
    pline(
      [
        [8, 7],
        [12, 2.5],
        [16, 7],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'geocache-box': (p) => [
    rect(4, 12, 16, 9, R(2, p, 4.5)),
    path('M4 15.5L20 15.5'),
    rect(10, 14, 4, 3.5, R(1, p, 1.75)),
    path('M12 9.5C10 8 9 6.8 9 5.5A3 3 0 0 1 15 5.5C15 6.8 14 8 12 9.5Z'),
    dot(12, 5.5),
  ],
  'fly-rod': (p) => [
    path('M3 21L19 3'),
    round(9, 18, 2.5, p),
    path('M4.41 19.42L6.5 18'),
    path('M19 3c3 4 1 8-1 10s-1 5 1 6'),
  ],
  'fishing-reel': (p) => [
    path('M4 3L16 3'),
    path('M10 3L10 8'),
    round(10, 12.5, 4.5, p),
    rect(17, 8, 4, 9, R(1.5, p, 2)),
    path('M14.5 12.5L17 12.5'),
    path('M7.5 16.3L6.17 18.66'),
    round(5.5, 20, 1.5, p),
  ],
  'fishing-lure': () => [
    path('M3 9.5C6 5.5 13 5 19 9.5C13 14 6 13.5 3 9.5Z'),
    dot(6.5, 9),
    path('M9 12.64L9 15.5C9 18.5 13 18.5 13 15.5'),
    path('M19 9.5C20.5 11 21 12.5 20.5 14.5'),
  ],
  'fly-fishing-fly': (p) => [
    path('M18 4.5L18 16C18 23 8 23 8 16L10.5 18'),
    round(18, 3.5, 1, p),
    path('M18 8C14 5 9 4.5 5 6C7 10 12 12 18 10'),
    path('M18 12L13 14.5'),
    path('M18 14L15 17'),
  ],
  gaff: (p) => [
    poly(
      [
        [6.96, 12.41],
        [9.09, 14.54],
        [4.84, 18.78],
        [2.72, 16.66],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8.03 13.47L14.04 7.46'),
    path('M14.04 7.46C17.92 3.58 22.87 8.53 18.99 12.41L16.51 14.89'),
    path('M16.51 14.89L16.37 11.92'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  slackline: P(6, ['swing'], swing([3, 4, 5], [12, 18], 6)),
  'orienteering-flag': P(3, ['swing'], swing(ALL, [12, 3], 8)),
  'geocache-box': P(5, ['lift'], lift([3, 4], [12, 9.5], 1.2)),
  'fly-rod': P(4, ['swing'], swing(ALL, [3, 21], 8)),
  'fishing-reel': P(7, ['swing'], swing([5, 6], [10, 12.5], 40)),
  'fishing-lure': P(4, ['swing'], swing(ALL, [11.84, 12.03], 8)),
  'fly-fishing-fly': P(5, ['flicker'], flicker([2, 3, 4], [18, 10])),
  gaff: P(4, ['swing'], swing(ALL, [2.5, 19], 8)),
}
