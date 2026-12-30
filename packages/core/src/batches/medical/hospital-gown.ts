// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hospital-gown': 'medical',
  'patient-wristband': 'medical',
  'medication-cart': 'medical',
  'nurse-cap': 'medical',
  'scrub-top': 'medical',
  'clog-shoe': 'medical',
  'call-button': 'medical',
  'privacy-screen': 'medical',
  'exam-table': 'medical',
  gurney: 'medical',
}

export const recipes: Record<string, Recipe> = {
  'hospital-gown': () => [
    path('M9 3.5L4.5 5.5L3 10.5L6.5 12V21H17.5V12L21 10.5L19.5 5.5L15 3.5C14.8 5.3 13.6 6.5 12 6.5S9.2 5.3 9 3.5z'),
    dot(10, 10.5),
    dot(14, 10.5),
    dot(12, 14),
    dot(10, 17.5),
    dot(14, 17.5),
  ],
  'patient-wristband': (p) => [
    path('M6 16.5C3.8 15.3 2.5 13.3 2.5 11C2.5 7 6.8 4 12 4S21.5 7 21.5 11C21.5 13.3 20.2 15.3 18 16.5'),
    path('M6.8 11.4C7 9 9.2 8 12 8S17 9 17.2 11.4'),
    rect(6, 11, 12, 9, R(2, p, 4.5)),
    path('M9 13.5L9 17.5'),
    path('M11.5 13.5L11.5 17.5'),
    dot(15, 15.5),
  ],
  'medication-cart': (p) => [
    rect(3.5, 4.5, 15, 13, R(2, p, 6.5)),
    path('M11 6.5L11 9.5'),
    path('M9.5 8L12.5 8'),
    path('M3.5 11.5L18.5 11.5'),
    path('M8.5 14.5L13.5 14.5'),
    pline(
      [
        [18.5, 6.5],
        [21, 6.5],
        [21, 3.5],
      ],
      [0, 1, 0],
      p,
    ),
    round(6.5, 19, 1.5, p),
    round(15.5, 19, 1.5, p),
  ],
  'nurse-cap': () => [path('M3 9C7.5 5 16.5 5 21 9L18.5 18H5.5z'), path('M12 9.5L12 14.5'), path('M9.5 12L14.5 12')],
  'scrub-top': (p) => [
    poly(
      [
        [8.5, 3.5],
        [2.5, 6.5],
        [4.5, 12],
        [7, 11],
        [7, 20.5],
        [17, 20.5],
        [17, 11],
        [19.5, 12],
        [21.5, 6.5],
        [15.5, 3.5],
        [12, 9],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(9.5, 14, 5, 3.5, R(1, p, 1.75)),
  ],
  'clog-shoe': (p) => [
    path('M3 15L3 12.5L8.5 12.5C10 12.5 10 6.5 14 6.5C18.5 6.5 21.5 10.5 21.5 15Z'),
    rect(2.5, 15, 19, 3, R(1.5, p, 1.5)),
    path('M3.5 12.5C3.5 7.5 8 6.5 10.44 9.23'),
    dot(15, 9.5),
    dot(18, 11),
  ],
  'call-button': (p) => [rect(6, 3, 10, 14, R(5, p, 5)), round(11, 8.5, 2.5, p), path('M11 17C11 22 16 18 18.5 21.5')],
  'privacy-screen': () => [
    path('M2.5 4L21.5 4'),
    path('M4 4L4 21'),
    path('M20 4L20 21'),
    path('M9.5 4L9.5 16.5'),
    path('M14.5 4L14.5 16.5'),
    path('M4 16.5q2.75 2.5 5.5 0q2.5 2.5 5 0q2.75 2.5 5.5 0'),
  ],
  'exam-table': (p) => [
    poly(
      [
        [3, 5],
        [5, 3.5],
        [10, 9],
        [22, 9],
        [22, 12],
        [9, 12],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(10.5, 12, 10.5, 8, R(1, p, 4)),
    round(5.5, 13, 3, p),
    path('M14 15.5L17.5 15.5'),
  ],
  gurney: (p) => [
    rect(2.5, 7.5, 19, 3, R(1.5, p, 1.5)),
    path('M4.5 7.5L4.5 6A1.5 1.5 0 0 1 6 4.5L8.5 4.5A1.5 1.5 0 0 1 10 6L10 7.5'),
    path('M6 10.5L17.17 17.25'),
    path('M18 10.5L6.83 17.25'),
    round(6, 18.5, 1.5, p),
    round(18, 18.5, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hospital-gown': P(6, ['swing'], swing(ALL, [12, 3.5], 5)),
  'patient-wristband': P(6, ['pop'], pop(ALL, [12, 12], 0.08)),
  'medication-cart': P(8, ['rattle'], rattle(ALL, [12.25, 20.5], 1)),
  'nurse-cap': P(3, ['bounce'], lift(ALL, [12, 18], 1)),
  'scrub-top': P(2, ['swing'], swing(ALL, [12, 3.8], 5)),
  'clog-shoe': P(5, ['step'], lift(ALL, [12, 18], 1)),
  'call-button': P(3, ['press'], press(1, [11, 8.5], 1)),
  'privacy-screen': P(6, ['sway'], swing([3, 4, 5], [12, 4], 4)),
  'exam-table': P(4, ['lift'], lift(ALL, [12.25, 20], 1)),
  gurney: P(6, ['rattle'], rattle(ALL, [12, 20], 1)),
}
