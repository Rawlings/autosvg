// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'venus-figurine': 'design',
  'cave-painting': 'design',
  arrowhead: 'design',
  'stone-axe': 'design',
  'bronze-helmet': 'design',
  'knight-armor': 'design',
  chainmail: 'design',
  'heraldic-shield': 'design',
  broadsword: 'design',
  katana: 'design',
}

export const recipes: Record<string, Recipe> = {
  'venus-figurine': () => [
    path(
      'M12 2.5C14 2.5 15 3.7 15 5.5S14.3 8 13.5 8.5C16.5 9 18.5 11 18 13.5S15.5 16 15 17.5S14 21.5 12 21.5S9.5 19 9 17.5S6.5 16 6 13.5S7.5 9 10.5 8.5C9.7 8 9 7.3 9 5.5S10 2.5 12 2.5Z',
    ),
    path('M9 12C9.8 13.3 11.2 13.3 12 12C12.8 13.3 14.2 13.3 15 12'),
    path('M9.05 5L14.95 5'),
  ],
  'cave-painting': () => [
    path('M7 3.5C10 2.5 15 2.5 18 4S21 8 21 12S20.5 19.5 18 20.5S9 21.5 6 20.5S3 15.5 3 11.5S4 4.5 7 3.5Z'),
    path('M7 16.5L7 12.5C7 11.5 8 10.5 9 10.5L13 10.5L15 8L17.5 9L16 11L16 16.5'),
    path('M9.5 14L9.5 16.5M13 14L13 16.5'),
    dot(7.5, 7.5),
    dot(10.5, 6.5),
  ],
  arrowhead: () => [
    path('M12 2.5C15 6 17.5 10.5 18.5 15.5L14.5 14L14 17L14 21.5L10 21.5L10 17L9.5 14L5.5 15.5C6.5 10.5 9 6 12 2.5Z'),
    path('M12 6v8'),
  ],
  'stone-axe': () => [
    path('M4 21L14.5 3.5'),
    path('M10.2 3.7L20 7.3C21 10.3 19.5 13.1 16 14.5L8 7.1Z'),
    path('M14.5 5.3L11.5 10.3'),
  ],
  'bronze-helmet': () => [
    path(
      'M5 20L5 12C5 6.5 8 3.5 12 3.5S19 6.5 19 12L19 20L14.5 21L14.5 14L16.5 11.5L13 11.5L13 16.5L11 16.5L11 11.5L7.5 11.5L9.5 14L9.5 21Z',
    ),
    path('M12 3.5L12 7'),
  ],
  'knight-armor': () => [
    path('M8.5 4C10 6.5 14 6.5 15.5 4L17 9.5L15.5 15.5L8.5 15.5L7 9.5Z'),
    path('M8.5 4C5.5 3.5 3 5.5 3 10L7.2 10M15.5 4C18.5 3.5 21 5.5 21 10L16.8 10'),
    path('M8.5 15.5L7 20.5L17 20.5L15.5 15.5'),
    path('M12 8.5L12 15.5'),
  ],
  chainmail: () => [
    path('M9 3.5C9 6 10.5 7 12 7S15 6 15 3.5L21 7L19 11.5L17 10.5L17 21L7 21L7 10.5L5 11.5L3 7Z'),
    path('M9 10.5C9 12.5 11 12.5 11 10.5C11 12.5 13 12.5 13 10.5C13 12.5 15 12.5 15 10.5'),
    path('M9 14c0 2 2 2 2 0 0 2 2 2 2 0 0 2 2 2 2 0'),
    path('M9 17.5C9 19.5 11 19.5 11 17.5C11 19.5 13 19.5 13 17.5C13 19.5 15 19.5 15 17.5'),
  ],
  'heraldic-shield': (p) => [
    poly(
      [
        [6, 7],
        [6, 2.5],
        [9, 4.5],
        [12, 2.5],
        [15, 4.5],
        [18, 2.5],
        [18, 7],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M4.5 9.5L19.5 9.5L19.5 13C19.5 17.5 16 20 12 21.5C8 20 4.5 17.5 4.5 13Z'),
    path('M8 16L12 12.5L16 16'),
  ],
  broadsword: (p) => [
    path('M9.5 15.5L9.5 5.5L12 2.5L14.5 5.5L14.5 15.5Z'),
    path('M5 17C5 16 6 15.5 7 15.5L17 15.5C18 15.5 19 16 19 17'),
    path('M12 15.5L12 19.5'),
    round(12, 20.5, 1, p),
    path('M12 6L12 12.5'),
  ],
  katana: () => [
    path('M8.5 13.5C12 9 16 5.5 21 3C20 7.5 15.5 12 10.5 15.5Z'),
    path('M6 11L13 18'),
    path('M8.5 13.5L3 19L5 21L10.5 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'venus-figurine': P(3, ['turn'], swing(ALL, [12, 21.5], 6)),
  'cave-painting': P(5, ['flicker'], pop([1, 2], [12.25, 12.25], 0.08)),
  arrowhead: P(2, ['fly'], lift(ALL, [12, 12], 1.5)),
  'stone-axe': P(3, ['chop'], swing(ALL, [4, 21], -8)),
  'bronze-helmet': P(2, ['don'], press([0, 1], [12, 3.5], 1)),
  'knight-armor': P(4, ['stand'], press([0, 1], [12, 15.5], 1)),
  chainmail: P(4, ['jingle'], swing(ALL, [12, 4], 5)),
  'heraldic-shield': P(3, ['guard'], lift(0, [12, 7], 1)),
  broadsword: P(5, ['swing'], swing(ALL, [12, 19], 10)),
  katana: P(3, ['slash'], swing(ALL, [3.5, 20.5], -7)),
}
