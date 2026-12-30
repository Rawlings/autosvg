// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, pline, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'beer-stein': 'tools',
  'pretzel-stand': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'beer-stein': () => [
    path('M5 8L16 8L16 20A1.5 1.5 0 0 1 14.5 21.5L6.5 21.5A1.5 1.5 0 0 1 5 20Z'),
    path('M16 10.5L17.5 10.5A2 2 0 0 1 19.5 12.5L19.5 15.5A2 2 0 0 1 17.5 17.5L16 17.5'),
    path('M5 8C5 5.5 6.5 4.5 8.5 5C9 2.5 13 2 14 4.5C16 4.5 17 6 16 8'),
    path('M9 11.5L9 18'),
    path('M12.5 11.5L12.5 18'),
  ],
  'pretzel-stand': (p) => [
    path('M6 21.5L18 21.5'),
    path('M12 16.58L12 21.5'),
    path('M12 16.5C7.5 18.5 2.5 16.5 3.5 12S10 8 12 11.5C14 8 19.5 7.5 20.5 12S16.5 18.5 12 16.5Z'),
    path('M7.98 17.26C11 15 14 12.5 15.35 8.92'),
    path('M16.02 17.26C13 15 10 12.5 8.65 8.92'),
    pline(
      [
        [12, 11.5],
        [12, 3],
        [15, 3],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'beer-stein': P(5, ['swing'], swing(ALL, [12.25, 21.5], 8)),
  'pretzel-stand': P(6, ['swing'], swing([2, 3, 4], [12, 9], 6)),
}
