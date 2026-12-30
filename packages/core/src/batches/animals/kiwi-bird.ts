// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, pline, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'kiwi-bird': 'animals',
  dodo: 'animals',
  pigeon: 'animals',
  dove: 'animals',
  swallow: 'animals',
}

export const recipes: Record<string, Recipe> = {
  'kiwi-bird': (p) => [
    path(
      'M10.5 7C13.5 4.5 19 5 21 8.5C22.5 11.5 20.5 15.5 16 15.5C12 15.5 10 13 9.5 10.5C8.5 10.5 7 9.5 7 8C7 6.3 9 5.5 10.5 7Z',
    ),
    path('M7.1 8.5C5 11 3.5 14.5 3 18.5'),
    dot(9.5, 8),
    pline(
      [
        [13.5, 15.13],
        [13.5, 19],
        [11.5, 19],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [17.5, 15.3],
        [17.5, 19],
        [15.5, 19],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  dodo: (p) => [
    path(
      'M9.5 8C9.5 5.5 11 4 13 4C15 4 16 5.5 16 7.5C16 9 15.5 10 15.5 11C18.5 11.5 20 13.5 19 15.5C18 17.5 15.5 18.5 13 18.5C9.5 18.5 7.5 16 8 13C8.3 11 9.5 10 9.5 8z',
    ),
    path('M10 6C7 5 3.5 5.5 3.5 8.5C3.5 10.5 5 11.5 6 10C7 8.5 8.5 9.5 9.29 9.41'),
    dot(13, 7),
    path('M18.8 12.8C20.5 12.5 22 11 20.5 9.5C19 8 17.5 10.5 19.5 10.8'),
    pline(
      [
        [11, 18.17],
        [11, 21],
        [9, 21],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [15, 18.27],
        [15, 21],
        [13, 21],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  pigeon: (p) => [
    path(
      'M5.5 7C5.5 5 7 3.5 9 3.5C11 3.5 12.5 5 12.5 7C12.5 9 13 10 15.5 11C18 12 19.5 14 21.5 17C19 17.5 17 17 16 16.5C14.5 18 12.5 18 11 18C7.5 18 5.5 15.5 6 12.5C6.3 10.5 5.5 9 5.5 7z',
    ),
    path('M5.6 6L2.5 7.5L5.6 8.5'),
    dot(9, 7),
    path('M9.5 12C12 11.5 15 13 16 16.5'),
    pline(
      [
        [9.5, 17.8],
        [9.5, 21],
        [7.5, 21],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [13, 18],
        [13, 21],
        [11, 21],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  dove: () => [
    path(
      'M5 12C5.5 9.5 8 8.5 9.5 10C10.5 11 11 12 12 12C12 8 14.5 5.5 18.5 4.5C19 8 18.5 11 16.5 13.5L21.5 16C19.5 18 17 18 15.5 17.5C13.5 20.5 9 20.5 7.5 16.5C7 15 6.5 13.5 5 12Z',
    ),
    dot(8.5, 12),
    path('M5 12C4 14.5 3 16.5 2.5 19.5'),
    path('M3.2 16.8C5 16.8 5.8 15.8 5.8 14.5C4.2 14.5 3.2 15.3 3.2 16.8Z'),
  ],
  swallow: () => [
    path(
      'M12 3C13.2 3 14 4.2 14 5.5L13.8 8C17 8 20.5 10 21.5 15C18.5 13 16 12.5 13.5 13L16.5 21L12 16.5L7.5 21L10.5 13C8 12.5 5.5 13 2.5 15C3.5 10 7 8 10.2 8L10 5.5C10 4.2 10.8 3 12 3z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'kiwi-bird': P(5, ['peck'], swing([0, 1, 2], [15.5, 14.5], -6)),
  dodo: P(6, ['bob'], swing([0, 1, 2, 3], [13, 18], -6)),
  pigeon: P(6, ['bob'], swing([0, 1, 2, 3], [11, 18], -5)),
  dove: P(4, ['flap'], swing(0, [13, 16], -6)),
  swallow: P(1, ['soar'], lift(ALL, [12, 12], 1)),
}
