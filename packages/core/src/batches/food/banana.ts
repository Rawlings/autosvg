// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  banana: 'food',
  orange: 'food',
  lemon: 'food',
  pear: 'food',
  peach: 'food',
  pineapple: 'food',
  watermelon: 'food',
  grapes: 'food',
  strawberry: 'food',
  blueberry: 'food',
}

export const recipes: Record<string, Recipe> = {
  banana: () => [
    path('M16.5 4C17.5 11 13 17 4 17C4.5 19 7.5 20.5 11 20.5C17.5 20.5 21 13.5 19 6.5L19 4z'),
    path('M4.98 16.98C11.5 17.5 16.5 13.5 17.5 8'),
  ],
  orange: (p) => [
    round(12, 13.5, 7.5, p),
    path('M12 6V3'),
    path('M12 6C13 3 15.5 3 17.5 3.5C17 6 14.5 7 12 6z'),
    dot(9, 11),
  ],
  lemon: () => [
    path(
      'M4.5 19.5C3.5 18.5 4.5 17 5 16.5C3.5 11.5 8 5 15 5.5C16 5 17.5 3.5 19.5 4.5C20.5 5.5 19.5 7 19 8C20.5 13 16 19.5 9 18.5C8 19 6 21 4.5 19.5z',
    ),
    path('M8 12C8.5 10 10 8.5 12 8'),
  ],
  pear: () => [
    path(
      'M12 6.5C9.5 6.5 9 9 8.5 11C7.5 12.5 5.5 13.5 5.5 16C5.5 19 8.5 21 12 21S18.5 19 18.5 16C18.5 13.5 16.5 12.5 15.5 11C15 9 14.5 6.5 12 6.5z',
    ),
    path('M12 6.5C12 5 12.5 4 14 3'),
  ],
  peach: () => [
    path('M12 7.5C9.5 5.5 4 7 4 13C4 18 8.5 21 12 21S20 18 20 13C20 7 14.5 5.5 12 7.5z'),
    path('M12 7.5C15 10 15.5 14 13.5 17'),
    path('M12 7.5C11.5 4 9 2.5 6.5 3C7 5.5 9 7 12 7.5Z'),
  ],
  pineapple: () => [
    path('M12 9.5C15.2 9.5 17.5 12.1 17.5 15.5S15.2 21.5 12 21.5S6.5 18.9 6.5 15.5S8.8 9.5 12 9.5Z'),
    path(
      'M12 9.5C9.5 9.2 7.5 7.5 6.5 4.8C8.5 4.7 9.9 5.5 10.5 6.7C10.3 5 11 3.5 12 2.5C13 3.5 13.7 5 13.5 6.7C14.1 5.5 15.5 4.7 17.5 4.8C16.5 7.5 14.5 9.2 12 9.5Z',
    ),
    path('M6.86 13.36L14.4 20.9M9.6 10.1L17.14 17.64'),
    path('M17.14 13.36L9.6 20.9M14.4 10.1L6.86 17.64'),
  ],
  watermelon: () => [
    path('M3 8h18a9 9 0 0 1-18 0z'),
    path('M5.5 8a6.5 6.5 0 0 0 13 0'),
    dot(9.5, 10.5),
    dot(14.5, 10.5),
    dot(12, 12),
  ],
  grapes: (p) => [
    round(7.5, 9.5, 2.5, p),
    round(12.5, 9.5, 2.5, p),
    round(17.5, 9.5, 2.5, p),
    round(10, 14, 2.5, p),
    round(15, 14, 2.5, p),
    round(12.5, 18.5, 2.5, p),
    path('M12.5 7C12.5 4.5 11 3.5 9 3.5'),
  ],
  strawberry: () => [
    path('M12 7C8 5.5 4.5 8 4.5 11C4.5 15.5 9 20 12 21C15 20 19.5 15.5 19.5 11C19.5 8 16 5.5 12 7z'),
    path('M8 4L12 7L16 4'),
    path('M12 7V3'),
    dot(9, 11.5),
    dot(15, 11.5),
    dot(12, 15),
  ],
  blueberry: (p) => [
    round(8, 15.5, 5.5, p),
    round(17.5, 16.5, 4, p),
    path('M5.8 13.2L7 14.1L8 12.4L9 14.1L10.2 13.2L9.7 15.8L6.3 15.8Z'),
    path('M16 14.7L16.7 15.3L17.3 14.1L17.9 15.3L18.6 14.7L18.3 16.5L16.3 16.5Z'),
    path('M11.9 11.6C11.9 6.6 14.9 3.5 20 3.5C20 8.5 17 11.6 11.9 11.6ZM11.9 11.6L16.2 7.3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  banana: P(2, ['peel'], swing(ALL, [11.78, 12.25], 8)),
  orange: P(4, ['bounce'], lift(ALL, [12, 21], 1)),
  lemon: P(2, ['roll'], swing(ALL, [12, 12.11], 10)),
  pear: P(2, ['sway'], swing(ALL, [12, 21], 7)),
  peach: P(3, ['bounce'], lift(ALL, [12, 21], 1)),
  pineapple: P(4, ['sway'], swing(ALL, [12, 21.5], 6)),
  watermelon: P(5, ['rock'], swing(ALL, [12, 17], 8)),
  grapes: P(7, ['sway'], swing(ALL, [12.5, 3.5], 6)),
  strawberry: P(6, ['bounce'], lift(ALL, [12, 21], 1)),
  blueberry: P(5, ['bounce'], lift(ALL, [12, 21], 1)),
}
