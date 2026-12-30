// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  nectarine: 'produce',
  cranberry: 'produce',
  mulberry: 'produce',
}

export const recipes: Record<string, Recipe> = {
  nectarine: () => [
    path('M12 7.5C8 5 3.5 7.5 3.5 13S8 21.5 12 21.5S20.5 18.5 20.5 13S16 5 12 7.5Z'),
    path('M12 7.5C9.5 9.5 9 13.5 10.5 16.5'),
    path('M12 7.5C12 4.5 14.5 2.5 18 2.5C18 5.5 15.5 7.5 12 7.5Z'),
  ],
  cranberry: (p) => [
    round(7.5, 17, 3.5, p),
    round(16.5, 17, 3.5, p),
    round(12, 11, 3.5, p),
    path('M12 7.5L12 4.66'),
    path('M12 5C10.5 2.5 7.5 2 5 3C5.5 5.5 8.5 7 12 5Z'),
    path('M12 5C13.5 2.5 16.5 2 19 3C18.5 5.5 15.5 7 12 5Z'),
  ],
  mulberry: () => [
    path(
      'M12 6C14 6 15.5 7 15.5 8.5C17.5 9 18 11.5 16.5 13C18 14.5 17 17 15 17.5C15 19.5 13.5 21 12 21S9 19.5 9 17.5C7 17 6 14.5 7.5 13C6 11.5 6.5 9 8.5 8.5C8.5 7 10 6 12 6Z',
    ),
    path('M12 6L12 2.5'),
    dot(10, 10.5),
    dot(14, 11.5),
    dot(11, 14.5),
    dot(13, 17.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  nectarine: P(3, ['bounce'], lift(ALL, [12, 21.5], 1)),
  cranberry: P(6, ['swing'], swing(ALL, [12, 2.52], 6)),
  mulberry: P(6, ['swing'], swing(ALL, [12, 2.5], 8)),
}
