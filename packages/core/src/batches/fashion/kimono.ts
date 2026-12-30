// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  kimono: 'fashion',
  sari: 'fashion',
  kurta: 'fashion',
  hanbok: 'fashion',
  qipao: 'fashion',
  dirndl: 'fashion',
  lederhosen: 'fashion',
  kilt: 'fashion',
  sarong: 'fashion',
  abaya: 'fashion',
}

export const recipes: Record<string, Recipe> = {
  kimono: (p) => [
    poly(
      [
        [8.5, 3.5],
        [15.5, 3.5],
        [21, 6],
        [21, 15.5],
        [17, 15.5],
        [17, 21],
        [7, 21],
        [7, 15.5],
        [3, 15.5],
        [3, 6],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M9 3.5L14 11'),
    path('M15 3.5L12.15 8.23'),
    path('M7 11L17 11'),
    path('M7 14L17 14'),
  ],
  sari: () => [
    path('M9 3C10 5 14 5 15 3L17.5 4.5L18 8.5L15.5 9.5L18.5 21H5.5L8.5 9.5L6 8.5L6.5 4.5z'),
    path('M15 3.2C14 7 11.5 10 8 11.5'),
    path('M17.5 4.5C17 10 13.5 13.5 7.36 13.88'),
    path('M11 17L10.5 21'),
    path('M14 16L14.5 21'),
  ],
  kurta: (p) => [
    poly(
      [
        [9.5, 3],
        [14.5, 3],
        [18, 5],
        [20.5, 14],
        [17.5, 15],
        [16, 10],
        [17.5, 21],
        [6.5, 21],
        [8, 10],
        [6.5, 15],
        [3.5, 14],
        [6, 5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M12 3L12 10'),
    path('M9 21L9 17'),
    path('M15 21L15 17'),
  ],
  hanbok: () => [
    path('M9.5 3L5 5.5L3.5 10C5.5 10.5 7 10 8 9H16C17 10 18.5 10.5 20.5 10L19 5.5L14.5 3'),
    path('M8 9C7 13 4 17 3.5 21H20.5C20 17 17 13 16 9'),
    path('M9.5 3L13 8L14.5 3'),
    path('M13 8L13 15'),
    path('M13 8L15.5 13'),
  ],
  qipao: () => [
    path('M10 2.5H14V4.5L17.5 6L16.5 9C15 11 15 12.5 16.5 15L15.5 21H8.5L7.5 15C9 12.5 9 11 7.5 9L6.5 6L10 4.5z'),
    path('M12 4.5C12 7.5 14 9 16.5 9'),
    path('M12.5 21L13 16.5'),
    path('M10 4.5L14 4.5'),
  ],
  dirndl: (p) => [
    path('M8.5 4C5 3 3 6 5 9L8.5 8'),
    path('M15.5 4C19 3 21 6 19 9L15.5 8'),
    path('M8.5 4C8.5 8.5 15.5 8.5 15.5 4V12H8.5z'),
    path('M8.5 12L4 21H20L15.5 12'),
    pline(
      [
        [10, 12],
        [9, 18],
        [15, 18],
        [14, 12],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  lederhosen: (p) => [
    path('M6.5 12H17.5L19 20.5H13.5L12 16.5L10.5 20.5H5z'),
    path('M8.5 12L8.5 3'),
    path('M15.5 12L15.5 3'),
    path('M8.5 6.5L15.5 6.5'),
    pline(
      [
        [9.5, 12],
        [9.5, 14.5],
        [14.5, 14.5],
        [14.5, 12],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  kilt: (p) => [
    rect(6.5, 3.5, 11, 3.5, R(1, p, 1.75)),
    path('M6.79 6.71L4 20.5L20 20.5L17.21 6.71'),
    path('M10 11H14V12.5C14 15.5 10 15.5 10 12.5z'),
    path('M12 7L12 11'),
    path('M7.8 11L7 20.5'),
    path('M16.2 11L17 20.5'),
  ],
  sarong: () => [
    path('M6.5 3.5H17.5L18.5 20.5H5.5z'),
    path('M6.29 7L17.71 7'),
    path('M14.5 7C14.5 12 12 17 8.5 20.5'),
    path('M14.5 7L16 12.5'),
    path('M14.5 7L18 11'),
  ],
  abaya: () => [
    path(
      'M9.5 2.5C10.5 4.5 13.5 4.5 14.5 2.5L16.5 3.5C18.5 6 19.5 11 20 15L17 16L15.5 9L18.5 21.5L5.5 21.5L8.5 9L7 16L4 15C4.5 11 5.5 6 7.5 3.5Z',
    ),
    path('M12 4L12 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  kimono: P(5, ['swing'], swing(ALL, [12, 3.5], 3)),
  sari: P(5, ['swing'], swing(ALL, [12, 3], 3)),
  kurta: P(4, ['swing'], swing(ALL, [12, 3], 3)),
  hanbok: P(5, ['swing'], swing(ALL, [12, 3], 3)),
  qipao: P(4, ['swing'], swing(ALL, [12, 2.5], 3)),
  dirndl: P(5, ['swing'], swing(ALL, [12, 3.8], 3)),
  lederhosen: P(5, ['press'], press(ALL, [12, 20.5], 1)),
  kilt: P(6, ['swing'], swing(ALL, [12, 3.5], 3)),
  sarong: P(5, ['swing'], swing(ALL, [12, 3.5], 3)),
  abaya: P(2, ['swing'], swing(ALL, [12, 2.5], 3)),
}
