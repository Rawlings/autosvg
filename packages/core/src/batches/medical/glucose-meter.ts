// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pop, press, pulse, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'glucose-meter': 'medical',
  'glucose-test-strip': 'medical',
  'lancet-device': 'medical',
  lancet: 'medical',
  'insulin-pen': 'medical',
  'insulin-pump': 'medical',
  'insulin-vial': 'medical',
  'continuous-glucose-sensor': 'medical',
  'thyroid-gland': 'medical',
  'adrenal-gland': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'glucose-meter': (p) => [
    rect(6, 6, 12, 15.5, R(3, p, 6)),
    rect(8.5, 9, 7, 5.5, R(1, p, 2.75)),
    round(12, 18, 1, p),
    rect(10, 2.5, 4, 3.5, R(0.5, p, 1.75)),
  ],
  'glucose-test-strip': (p) => [
    rect(8.5, 2.5, 7, 12.5, R(1.5, p, 3.5)),
    path('M10.75 2.5L10.75 6'),
    path('M13.25 2.5L13.25 6'),
    round(12, 11, 1, p),
    path('M12 16.8C13 18 13.8 18.8 13.8 19.4A1.8 1.8 0 0 1 10.2 19.4C10.2 18.8 11 18 12 16.8Z'),
  ],
  'lancet-device': (p) => [
    rect(8.5, 6, 7, 12, R(2.5, p, 3.5)),
    rect(10, 2.5, 4, 3.5, R(0.5, p, 1.75)),
    poly(
      [
        [9.5, 18],
        [14.5, 18],
        [13.5, 21.5],
        [10.5, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8.5 9.5L15.5 9.5'),
    path('M12 12.5L12 14.5'),
  ],
  lancet: (p) => [
    poly(
      [
        [12, 6.34],
        [17.66, 12],
        [11.29, 18.36],
        [5.64, 12.71],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    round(17, 7, 3, p),
    path('M8.46 15.54L3.87 20.13'),
    path('M12.71 11.29L10.59 13.41'),
  ],
  'insulin-pen': (p) => [
    poly(
      [
        [13.41, 6.34],
        [17.66, 10.59],
        [9.53, 18.72],
        [5.28, 14.47],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [17.66, 4.22],
        [19.78, 6.34],
        [16.6, 9.53],
        [14.47, 7.4],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7.4 16.6L4.22 19.78'),
    path('M13.41 10.59L11.29 12.71'),
  ],
  'insulin-pump': (p) => [
    rect(2.5, 3.5, 13, 12, R(2.5, p, 6)),
    rect(5, 6.5, 8, 3, R(0.5, p, 1.5)),
    dot(6.5, 12.5),
    dot(11.5, 12.5),
    path('M9 15.5C9 19.5 11.5 20.5 14 19.5S16 17.5 17.5 17'),
    round(18.5, 16, 3, p),
  ],
  'insulin-vial': (p) => [
    rect(8.5, 2.5, 7, 3, R(0.5, p, 1.5)),
    path(
      'M10 5.5L10 7C8 7.5 6.5 9 6.5 11L6.5 19A2 2 0 0 0 8.5 21L15.5 21A2 2 0 0 0 17.5 19L17.5 11C17.5 9 16 7.5 14 7L14 5.5',
    ),
    path('M12 11.5C13.3 13.1 14.3 14.2 14.3 15.3A2.3 2.3 0 0 1 9.7 15.3C9.7 14.2 10.7 13.1 12 11.5Z'),
  ],
  'continuous-glucose-sensor': (p) => [
    round(9.5, 14.5, 7, p),
    round(9.5, 14.5, 3, p),
    path('M15 5.5C17 5.5 18.5 7 18.5 9'),
    path('M15 2.5C18.8 2.5 21.5 5.2 21.5 9'),
  ],
  'thyroid-gland': () => [
    path(
      'M6.5 4C8.8 4 9.5 8.5 10 11.5C11 12.3 13 12.3 14 11.5C14.5 8.5 15.2 4 17.5 4C19.8 4 21 8 21 12.5S19 20.5 16.5 20.5C14.5 20.5 13.8 18 13.5 16L10.5 16C10.2 18 9.5 20.5 7.5 20.5C5 20.5 3 17 3 12.5S4.2 4 6.5 4Z',
    ),
    path('M10.5 3L10.5 7M13.5 3L13.5 7'),
  ],
  'adrenal-gland': () => [
    path(
      'M9.5 11C13.5 9.5 18.5 11 18.5 16C18.5 19.5 16 21.5 13 21.5S8.5 20 9 17.5C9.4 15.7 8.5 15 7.5 14.5C6 13.75 7 11.7 9.5 11Z',
    ),
    path('M6.5 9C6.5 5.5 9.5 2.5 12.5 3S17 7 18 10C14.5 7.5 10.5 7.5 6.5 9Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'glucose-meter': P(4, ['read'], lift(3, [12, 4.25], 1.2), on([1, 2], [12, 14], pulse(1, { t: 0.4, w: 0.6, s: 0.1 }))),
  'glucose-test-strip': P(5, ['dab'], lift([0, 1, 2, 3], [12, 15], 1), pop(4, [12, 16.8], 0.15)),
  'lancet-device': P(5, ['click'], press(1, [12, 2.5], 1.2), on(2, [12, 21.5], pulse(1, { t: 0.3, w: 0.7, y: 0.8 }))),
  lancet: P(4, ['prick'], lift([0, 1, 2, 3], [3.87, 20.13], 1.2), swing(1, [17, 7], 8)),
  'insulin-pen': P(4, ['inject'], press(1, [19.57, 4.43], 1), lift(2, [4.22, 19.78], 1)),
  'insulin-pump': P(6, ['dose'], pop(5, [18.5, 16], 0.12), on(1, [9, 8], pulse(1, { t: 0.3, w: 0.7, h: -0.1 }))),
  'insulin-vial': P(
    3,
    ['swirl'],
    swing([0, 1], [12, 21], 6),
    on(2, [12, 14.55], pulse(1, { t: 0.3, w: 0.7, s: 0.12 })),
  ),
  'continuous-glucose-sensor': P(
    4,
    ['signal'],
    ...stagger([2, 3], { x: 1, y: -1 }),
    on(1, [9.5, 14.5], pulse(1, { s: 0.15 })),
  ),
  'thyroid-gland': P(2, ['pulse'], pop(0, [12, 12.25], 0.08), on(1, [12, 3], pulse(1, { t: 0.3, w: 0.7, v: 0.1 }))),
  'adrenal-gland': P(
    2,
    ['secrete'],
    pop(1, [12.25, 10], 0.1),
    on(0, [12.65, 15.97], pulse(1, { t: 0.3, w: 0.7, s: 0.04 })),
  ),
}
