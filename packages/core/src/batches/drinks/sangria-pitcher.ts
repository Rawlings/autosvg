// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sangria-pitcher': 'drinks',
  porron: 'drinks',
  'port-bottle': 'drinks',
}

export const recipes: Record<string, Recipe> = {
  'sangria-pitcher': (p) => [
    path('M5 3.5L16 3.5L15 7.5C17 9.5 18 11.5 18 14.5C18 18.5 16 20.5 11 20.5S4 18.5 4 14.5C4 11.5 5 9.5 7 7.5Z'),
    path('M15.5 5.5C18.5 5 20.5 7.5 19.5 10.5C19 12 18 13 17.9 12.95'),
    path('M4.29 12L17.71 12'),
    round(8.5, 16, 2, p),
    round(13.5, 15.5, 1.5, p),
  ],
  porron: () => [
    path('M8.5 3L12.5 3L12.5 10C15.5 11 17.5 13 17.5 16C17.5 19 15 21 10.5 21S3.5 19 3.5 16C3.5 13 5.5 11 8.5 10Z'),
    path('M14.78 11.08L21 4L20 3L12.5 10'),
    path('M8.5 3L12.5 3'),
    path('M3.5 16L17.5 16'),
  ],
  'port-bottle': (p) => [
    path(
      'M10 2.5L14 2.5L14 7C14 8.5 17 9 17 11.5L17 20.5C17 21.3 16.3 21.5 15.5 21.5L8.5 21.5C7.7 21.5 7 21.3 7 20.5L7 11.5C7 9 10 8.5 10 7Z',
    ),
    path('M10 5L14 5'),
    rect(9.5, 13, 5, 5, R(1, p, 2.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sangria-pitcher': P(5, ['swing'], swing(ALL, [11.88, 20.5], 6)),
  porron: P(4, ['swing'], swing(ALL, [12.25, 12], 10)),
  'port-bottle': P(3, ['rattle'], swing(ALL, [12, 21.5], 6)),
}
