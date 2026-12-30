// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'splint-roll': 'medical',
  'stair-chair': 'medical',
  'rescue-can': 'medical',
  'patient-hoist': 'medical',
  'bed-pan-washer': 'medical',
  'amalgam-carrier': 'medical',
  'dental-elevator': 'medical',
  'prophy-cup': 'medical',
  'dental-bur': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'splint-roll': (p) => [
    path('M4.5 7L13.5 7C16 7 16 17 13.5 17L4.5 17'),
    path('M4.5 7C2 7 2 17 4.5 17S7 7 4.5 7Z'),
    pline(
      [
        [13.5, 7],
        [21, 7],
        [21, 17],
        [13.5, 17],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M18 10L18 14'),
  ],
  'stair-chair': (p) => [
    path('M4 3l3 1v9h10'),
    path('M7 13L7 15.5'),
    path('M15 13L18 10.5'),
    poly(
      [
        [4.18, 17.38],
        [18.73, 13.75],
        [19.82, 18.12],
        [5.27, 21.75],
      ],
      [2, 2, 2, 2],
      p,
    ),
  ],
  'rescue-can': () => [
    path('M8 7.5C8 5.5 9.5 3 12 3S16 5.5 16 7.5L17 16.5C17.3 19.2 15 21 12 21S6.7 19.2 7 16.5Z'),
    path('M7.61 11.01C4 11 4 16 7 16'),
    path('M16.39 11.01C20 11 20 16 17 16'),
  ],
  'patient-hoist': (p) => [
    pline(
      [
        [6, 20],
        [6, 4],
        [17, 4],
      ],
      [0, 1.5, 0],
      p,
    ),
    path('M17 4L17 8'),
    path('M13 12l4-4 4 4'),
    path('M13 12c0 6 8 6 8 0z'),
    path('M3 20L16 20'),
  ],
  'bed-pan-washer': (p) => [
    rect(5, 3, 14, 18, R(2, p, 7)),
    path('M5 7.5L19 7.5'),
    dot(8, 5.5),
    path('M8 12L16 12C16 16 14.5 17.5 12 17.5S8 16 8 12Z'),
  ],
  'amalgam-carrier': (p) => [
    poly(
      [
        [11.27, 8.2],
        [14.8, 11.73],
        [7.73, 18.8],
        [4.2, 15.27],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 14.5L5 17.5'),
    path('M3.5 16L6.5 19'),
    path('M12.79 9.71L16.5 6C18 4.5 19.5 4.5 21 6'),
    path('M7.5 9L13.5 15'),
  ],
  'dental-elevator': () => [
    path('M3.5 17C2 18.5 5.5 22 7 20.5L12 15.5C13 14.5 9.5 11 8.5 12Z'),
    path('M11 13L17 7'),
    path('M17 7C17.5 4 19 3 21 3C21 5 20 6.5 17 7Z'),
  ],
  'prophy-cup': (p) => [
    path('M6 3.5L18 3.5C17.5 8.5 16 11.5 14.5 12.5L9.5 12.5C8 11.5 6.5 8.5 6 3.5Z'),
    rect(9.5, 12.5, 5, 3, R(0.5, p, 1.5)),
    path('M12 15.5L12 21'),
    path('M10 18.5L14 18.5'),
  ],
  'dental-bur': (p) => [
    round(12, 7, 4.5, p),
    path('M12 2.5C9 5.5 9 8.5 12 11.5C15 8.5 15 5.5 12 2.5Z'),
    pline(
      [
        [10.5, 11.27],
        [10.5, 21.5],
        [13.5, 21.5],
        [13.5, 11.27],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'splint-roll': P(4, ['lift'], lift([2, 3], [21, 12], 1)),
  'stair-chair': P(4, ['rattle'], rattle(ALL, [11.7, 21.33], 1)),
  'rescue-can': P(3, ['swing'], swing(ALL, [12, 3], 8)),
  'patient-hoist': P(5, ['swing'], swing([1, 2, 3], [17, 4], 8)),
  'bed-pan-washer': P(4, ['rattle'], rattle(3, [12, 14.75], 1)),
  'amalgam-carrier': P(5, ['press'], press([1, 2], [3.5, 19], 1)),
  'dental-elevator': P(3, ['rattle'], swing(ALL, [12.07, 11.93], 10)),
  'prophy-cup': P(4, ['rattle'], rattle(ALL, [12, 12.25], 1)),
  'dental-bur': P(3, ['rattle'], rattle(ALL, [12, 12], 1)),
}
