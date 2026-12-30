// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, ramp, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'birthing-chair': 'medical',
  'delivery-bed': 'medical',
  'umbilical-clamp': 'medical',
  'fetal-doppler': 'medical',
  ovary: 'medical',
  'fallopian-tube': 'medical',
  cervix: 'medical',
  embryo: 'medical',
  'vaginal-speculum': 'medical',
  'obstetric-forceps': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'birthing-chair': (p) => [
    rect(7.5, 2.5, 9, 9.5, R(3, p, 4.5)),
    path('M3.5 14.5L8.5 14.5C8.5 19 15.5 19 15.5 14.5L20.5 14.5'),
    path('M5.5 14.5L4.5 21.5'),
    path('M18.5 14.5L19.5 21.5'),
    path('M3.5 9.5L3.5 14.5M20.5 9.5L20.5 14.5'),
  ],
  'delivery-bed': (p) => [
    poly(
      [
        [2, 5.5],
        [4.5, 4],
        [9, 10.5],
        [15, 10.5],
        [15, 13.5],
        [7.5, 13.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M14.71 10.79L18.48 6.69'),
    path('M15.5 4.5C17 7.5 20.5 7.5 21.5 4'),
    path('M11 13.5L11 17M5.5 17L16.5 17'),
    dot(6.5, 19.5),
    dot(15.5, 19.5),
  ],
  'umbilical-clamp': (p) => [
    round(5, 12, 2.5, p),
    pline(
      [
        [6.77, 10.23],
        [21.5, 6.5],
        [21.5, 10],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [6.77, 13.77],
        [21.5, 17.5],
        [21.5, 14],
      ],
      [0, 1, 0],
      p,
    ),
    path('M11 9.31L11 12.3M15 8.5L15 10.7M18.5 7.5L18.5 9.7'),
    path('M11 14.69L11 11.7M15 15.5L15 13.3M18.5 16.5L18.5 14.3'),
  ],
  'fetal-doppler': (p) => [
    rect(11.5, 2.5, 10, 15, R(3, p, 5)),
    rect(13.5, 5, 6, 6, R(1, p, 3)),
    dot(16.5, 14),
    path('M16.5 17.5C16.5 22 11.5 22 9.5 20S6 17.5 6 14.5'),
    path('M4.5 7L7.5 7L7.5 11L9.5 14.5L2.5 14.5L4.5 11Z'),
  ],
  ovary: (p) => [
    path('M5 15C5 11.5 8.5 8.5 12.5 8.5S20.5 11 20.5 15S17 21.5 12.5 21.5S5 18.5 5 15Z'),
    round(10, 14.5, 2, p),
    round(15.5, 16, 2.5, p),
    path('M2.5 12C3 5.5 9 2.5 14.5 3.5S20 7 20 7'),
    path('M17.11 4.22L15.5 6.5M19 5.5L18.5 8M20 7L21.5 9'),
  ],
  'fallopian-tube': (p) => [
    path('M2.5 7C5.5 5.5 8.5 7 9 9.5C8.5 13.5 5.5 15 5.5 18.5L5.5 21'),
    path('M8.38 8.08C11 3 16.5 1.5 19.5 5.5'),
    path('M8.56 11.34C11 7.5 14 6.5 17 9'),
    path('M19.5 5.5C21.5 6.5 22 8.5 21.5 11M19.5 5.5C20 8 19.5 10 18.5 11.5M17 9C17.5 10.5 17 11.5 16 12.5'),
    round(14.5, 17, 3, p),
  ],
  cervix: () => [
    path('M2.5 4C6 2 14 2 17.5 4C17.5 9 13 11 12.5 15.5L12.5 21L8 21L8 15.5C7.5 11 2.5 9 2.5 4Z'),
    path('M22 17.5L15.5 17.5'),
    path('M18 15L15.5 17.5L18 20'),
  ],
  embryo: () => [
    path(
      'M13.5 2.5C18 2.5 20.5 6 20.5 10.5C20.5 17 16 21.5 10.5 21.5C7 21.5 5 19 6 17S10 16.5 11 13.5C7 14 4 11.5 4 8S8 2.5 13.5 2.5Z',
    ),
    dot(9, 8),
    path('M13 13C15.5 12 17 14 16 15.5'),
  ],
  'vaginal-speculum': () => [
    path('M3 4C4 2.5 6.5 3 9 4.5L17.5 10L15.5 12.5C10 10.5 4.5 7.5 3 4Z'),
    path('M3 16C4.5 13.5 10 12.5 15.5 12.5L15.5 15C10.5 15.5 4.5 18 3 16Z'),
    path('M15.5 13L17 20.5'),
    path('M17.26 10.3L21.5 19.5'),
    path('M17.5 10L21 5.5'),
  ],
  'obstetric-forceps': () => [
    path('M9.5 2.5C3.5 2.5 4 10 11 12.5C11.5 8 12 3 9.5 2.5Z'),
    path('M14.5 2.5C20.5 2.5 20 10 13 12.5C12.5 8 12 3 14.5 2.5Z'),
    path('M11 12.5L17.5 21.5'),
    path('M13 12.5L6.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'birthing-chair': P(5, ['settle'], press(ALL, [12, 21.5], 0.8)),
  'delivery-bed': P(6, ['lift'], swing([1, 2], [15, 10.5], 10)),
  'umbilical-clamp': P(5, ['clamp'], swing([1, 3], [4.8, 12], 6), swing([2, 4], [4.8, 12], -6)),
  'fetal-doppler': P(5, ['throb'], pop(4, [6, 14.5], 0.15)),
  ovary: P(5, ['throb'], pop(2, [15.5, 16], 0.18)),
  'fallopian-tube': P(5, ['wave'], swing(3, [19, 5.5], 8)),
  cervix: P(3, ['point'], press([1, 2], [15.5, 17.5], 1.2)),
  embryo: P(3, ['float'], swing(ALL, [12.25, 12], 5)),
  'vaginal-speculum': withStates(
    P(5, ['open', 'open'], swing(0, [16.5, 11], 8), on(0, [16.5, 11], ramp(2, { r: 10 }))),
    ['open'],
  ),
  'obstetric-forceps': P(4, ['grip'], swing([0, 2], [12, 14], 4), swing([1, 3], [12, 14], -4)),
}
