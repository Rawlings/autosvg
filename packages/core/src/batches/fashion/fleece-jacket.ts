// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fleece-jacket': 'fashion',
  'duffle-coat': 'fashion',
  'pea-coat': 'fashion',
  'fur-coat': 'fashion',
  shawl: 'fashion',
  bra: 'fashion',
  'sports-bra': 'fashion',
  briefs: 'fashion',
  'boxer-shorts': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'fleece-jacket': (p) => [
    path('M9.29 5.71L5 7.5L2.5 17.5L6 18.5L7 12.5L7 21L17 21L17 12.5L18 18.5L21.5 17.5L19 7.5L14.71 5.71'),
    rect(9, 3, 6, 3, R(1, p, 1.5)),
    path('M12 6L12 21'),
    path('M12 9L13.5 10.5'),
    path('M7 18L17 18'),
  ],
  'duffle-coat': () => [
    path('M8.74 7.17C8 4 9.5 2.5 12 2.5C14.5 2.5 16 4 15.26 7.17'),
    path('M8.5 7L5.5 8L3 17.5L6 18.5L7 13V21.5H17V13L18 18.5L21 17.5L18.5 8L15.5 7L12 9.5z'),
    path('M12 9.5L12 21.5'),
    path('M9.5 12L14.5 12'),
    path('M9.5 15.5L14.5 15.5'),
  ],
  'pea-coat': (p) => [
    poly(
      [
        [9, 3],
        [15, 3],
        [18.5, 4.5],
        [21, 16],
        [18, 17],
        [17, 11],
        [17.5, 21],
        [6.5, 21],
        [7, 11],
        [6, 17],
        [3, 16],
        [5.5, 4.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M9 3L7.5 7.5L12 11L16.5 7.5L15 3'),
    dot(10, 13.5),
    dot(14, 13.5),
    dot(10, 17),
    dot(14, 17),
  ],
  'fur-coat': () => [
    path('M8 4.5L4.5 6L2.5 17H6.5L7.5 11V21H16.5V11L17.5 17H21.5L19.5 6L16 4.5'),
    path(
      'M8.5 3C6.5 3 5.5 5 7 6.5C5.5 8 6.5 10.5 9 10C9 12 11 12.5 12 11C13 12.5 15 12 15 10C17.5 10.5 18.5 8 17 6.5C18.5 5 17.5 3 15.5 3C14.5 5 13 6 12 6C11 6 9.5 5 8.5 3z',
    ),
    path('M12 11L12 21'),
    path('M7.5 18L16.5 18'),
  ],
  shawl: () => [
    path('M7 4C9 7 15 7 17 4L21.5 8L12 17L2.5 8z'),
    path('M6.09 11.4L4.5 14.5'),
    path('M9.17 14.32L8 17.5'),
    path('M12 17L12 21'),
    path('M14.83 14.32L16 17.5'),
    path('M17.91 11.4L19.5 14.5'),
  ],
  bra: () => [
    path(
      'M2.5 13C5 13 7 11.5 8.5 9C10 11.5 11.5 13 12 15C12.5 13 14 11.5 15.5 9C17 11.5 19 13 21.5 13L21.5 17C19 17 18 19 15.5 19C13.5 19 12.5 17 12 15C11.5 17 10.5 19 8.5 19C6 19 5 17 2.5 17Z',
    ),
    path('M8.5 9L8.5 5'),
    path('M15.5 9L15.5 5'),
  ],
  'sports-bra': () => [
    path('M7 3.5H9C9 9 15 9 15 3.5H17C17 7 18 9.5 20 11V20H4V11C6 9.5 7 7 7 3.5z'),
    path('M4 16.5L20 16.5'),
  ],
  briefs: () => [path('M3.5 6H20.5V10C16 11 14 14 13.5 19H10.5C10 14 8 11 3.5 10z'), path('M3.5 8.5L20.5 8.5')],
  'boxer-shorts': () => [path('M5 4H19L21 19.5H13.5L12 14L10.5 19.5H3z'), path('M4.7 7L19.3 7'), path('M12 7L12 11.5')],
}

export const poses: Record<string, PoseSpec> = {
  'fleece-jacket': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'duffle-coat': P(5, ['swing'], swing(ALL, [12, 2.5], 3)),
  'pea-coat': P(6, ['swing'], swing(ALL, [12, 3], 3)),
  'fur-coat': P(4, ['swing'], swing(ALL, [12, 3], 3)),
  shawl: P(6, ['swing'], swing(ALL, [12, 4], 4)),
  bra: P(3, ['swing'], swing(ALL, [12, 5], 4)),
  'sports-bra': P(2, ['press'], press(ALL, [12, 20], 0.8)),
  briefs: P(2, ['press'], press(ALL, [12, 19], 0.8)),
  'boxer-shorts': P(3, ['press'], press(ALL, [12, 19.5], 0.8)),
}
