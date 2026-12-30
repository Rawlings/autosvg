// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bird-statue': 'garden',
  'stone-lantern': 'garden',
  'fire-pit': 'garden',
  chiminea: 'garden',
  'water-feature': 'garden',
  'solar-path-light': 'garden',
  'tiki-torch': 'garden',
  'wind-spinner': 'garden',
  'garden-flag': 'garden',
  'welcome-sign': 'garden',
}

export const recipes: Record<string, Recipe> = {
  'bird-statue': (p) => [
    path(
      'M3.5 7L7 6C7.5 4 9 2.5 11 2.5S14.5 4 14.5 6C17.5 7 19.5 9.5 20.5 13.5C18.5 13 17 12.5 15.5 12.5C13 14.5 7 13 7 7.5',
    ),
    dot(10.5, 6),
    path('M11 13.11L11 17'),
    rect(6, 17, 11, 4.5, R(1, p, 2.25)),
  ],
  'stone-lantern': (p) => [
    path('M12 2.5L12 4.5'),
    path('M4 9Q9 8 12 4.5Q15 8 20 9Z'),
    rect(7.5, 9, 9, 6, 0),
    round(12, 12, 1, p),
    poly(
      [
        [5, 15],
        [19, 15],
        [17, 18],
        [7, 18],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [9, 18],
        [15, 18],
        [17, 21.5],
        [7, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'fire-pit': () => [
    path('M3 14L21 14C21 17.5 17 20 12 20S3 17.5 3 14Z'),
    path('M7 19L5.5 21.5'),
    path('M17 19L18.5 21.5'),
    path(
      'M12 3C13 6 16.5 7 16.5 10C16.5 11.5 15.5 13 14.5 14L9.5 14C8 13 7.5 11.5 7.5 10C7.5 8.5 8 7.5 9 6.5C9 8 10 9 11 9C10.5 7 11 4.5 12 3Z',
    ),
  ],
  chiminea: () => [
    path('M10 8L10 3L14 3L14 8C17 9 19 11.5 19 14.5C19 17.5 16 19 12 19S5 17.5 5 14.5C5 11.5 7 9 10 8Z'),
    path('M8.5 16L8.5 14C8.5 9.5 15.5 9.5 15.5 14L15.5 16Z'),
    path('M8.05 18.37L6.5 21.5'),
    path('M15.95 18.37L17.5 21.5'),
  ],
  'water-feature': () => [
    path('M3 16L21 16L21 17.5C21 19.5 18 21 12 21S3 19.5 3 17.5Z'),
    path('M7 9L17 9C16.5 11 14.5 12 12 12S7.5 11 7 9Z'),
    path('M12 12L12 16'),
    path('M12 9V4'),
    path('M12 4C10 4 9 5 9 6.5'),
    path('M12 4C14 4 15 5 15 6.5'),
  ],
  'solar-path-light': (p) => [
    path('M6 8C6 5 9 3.5 12 3.5S18 5 18 8Z'),
    poly(
      [
        [8.5, 8],
        [15.5, 8],
        [14.5, 13],
        [9.5, 13],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 13L12 20'),
    path('M9 21.5Q12 18.5 15 21.5'),
    path('M3.5 11L5 10'),
    path('M20.5 11L19 10'),
  ],
  'tiki-torch': (p) => [
    poly(
      [
        [8, 11],
        [16, 11],
        [14.5, 16],
        [9.5, 16],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 16L12 21.5'),
    path('M12 2.5C13 4.5 15.5 5.5 15.5 8C15.5 9.5 14 11 12 11S8.5 9.5 8.5 8C8.5 5.5 11 4.5 12 2.5Z'),
    path('M8.77 13.5L15.23 13.5'),
  ],
  'wind-spinner': () => [
    path('M12 9C12 5 14 3 17 3c0 3-1 6-5 6z'),
    path('M12 9c4 0 6 2 6 5c-3 0-6-1-6-5z'),
    path('M12 9c0 4-2 6-5 6c0-3 1-6 5-6z'),
    path('M12 9C8 9 6 7 6 4c3 0 6 1 6 5z'),
    path('M12 9L12 21.5'),
    dot(12, 9),
  ],
  'garden-flag': (p) => [
    path('M4.5 21L4.5 3.5'),
    path('M4.5 3.5L19.5 3.5'),
    path('M7.5 3.5L17.5 3.5L17.5 15.5L12.5 13L7.5 15.5Z'),
    round(12.5, 8.5, 2, p),
  ],
  'welcome-sign': (p) => [
    rect(3, 3.5, 18, 12, R(2, p, 6)),
    path('M12 12C10 10.7 8.8 9.5 8.8 8.2C8.8 6.2 11.2 5.9 12 7.5C12.8 5.9 15.2 6.2 15.2 8.2C15.2 9.5 14 10.7 12 12Z'),
    path('M8 15.5L8 21'),
    path('M16 15.5L16 21'),
    path('M2.5 21L21.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bird-statue': P(4, ['pop'], pop(ALL, [12, 21.5], 0.08)),
  'stone-lantern': P(6, ['pop'], pop(3, [12, 12], 0.5)),
  'fire-pit': P(4, ['flicker'], flicker(3, [12, 14])),
  chiminea: P(4, ['pop'], pop(1, [12, 13.31], 0.12)),
  'water-feature': P(6, ['pop'], pop([3, 4, 5], [12, 9], 0.15)),
  'solar-path-light': P(6, ['pop'], pop([4, 5], [12, 10.5], 0.1), lift(0, [12, 5.75], 1)),
  'tiki-torch': P(4, ['flicker'], flicker(2, [12, 11])),
  'wind-spinner': P(6, ['swing'], swing([0, 1, 2, 3], [12, 9], 30)),
  'garden-flag': P(4, ['swing'], swing([2, 3], [12.5, 3.5], 5)),
  'welcome-sign': P(5, ['rattle'], rattle([0, 1], [12, 9.5], 0.8)),
}
