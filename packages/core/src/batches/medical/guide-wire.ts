// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'guide-wire': 'medical',
  'shoulder-joint': 'medical',
  'peak-flow-meter': 'medical',
  'mucus-suction-catheter': 'medical',
  'nose-clip': 'medical',
  'anesthesia-vaporizer': 'medical',
  tourniquet: 'medical',
  'oral-airway': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'guide-wire': (p) => [round(10, 13.5, 7, p), round(10, 13.5, 4, p), path('M17 13.5L17 5.5C17 3 21 3 21 5.5L21 7')],
  'shoulder-joint': () => [
    path(
      'M13 5.5C16 5.5 18 7.5 18 10.5C18 12 18 12.5 18.5 13.5L21 20.5L17 20.5L14 15.5C11 15.5 9 13.5 9 10.5C9 7.5 10.5 5.5 13 5.5Z',
    ),
    path('M3 3.5C6 3.5 8.5 3.5 10 4C5.5 7.5 5.5 14 10 18C8.5 19.5 7 20 5.5 20.5C5 14 4 9 3 3.5Z'),
  ],
  'peak-flow-meter': (p) => [
    rect(7, 7.5, 14, 9, R(3, p, 4.5)),
    rect(3, 9.5, 4, 5, R(1, p, 2)),
    path('M10 13.5L18 13.5'),
    path('M14 10L14 13.5'),
  ],
  'mucus-suction-catheter': (p) => [
    rect(8, 10.5, 8, 10.5, R(2, p, 4)),
    path('M7 8L17 8'),
    path('M9 8L9 10.71'),
    path('M15 8L15 10.71'),
    path('M10 8C10 2.5 4 2 4 7.5L4 16.5'),
    path('M14 8C14 3.5 17 2.5 20.5 4'),
  ],
  'nose-clip': (p) => [
    path('M8.15 14.67C3 10 5 3 12 3S21 10 15.84 14.67'),
    poly(
      [
        [4.68, 16.06],
        [8.57, 13.81],
        [11.82, 19.44],
        [7.93, 21.69],
      ],
      [2.25, 2.25, 2.25, 2.25],
      p,
    ),
    poly(
      [
        [15.43, 13.81],
        [19.32, 16.06],
        [16.07, 21.69],
        [12.18, 19.44],
      ],
      [2.25, 2.25, 2.25, 2.25],
      p,
    ),
  ],
  'anesthesia-vaporizer': (p) => [
    rect(5, 9, 14, 12, R(2, p, 6)),
    rect(8, 3, 8, 6, R(1.5, p, 3)),
    path('M12 3L12 6'),
    rect(8, 13, 3.5, 5, R(1, p, 1.75)),
    path('M14 13L16 13'),
    path('M14 17L16 17'),
  ],
  tourniquet: (p) => [
    path('M3 10C8 9.5 16 9.5 21 11M3 19C8 19.5 16 19 21 17.5'),
    rect(9, 9, 6, 11, R(1.5, p, 3)),
    path('M6 4L18 6'),
    path('M12 5L12 9'),
  ],
  'oral-airway': (p) => [
    path('M6 6L11 6C18 6 21.5 11 20.5 20L15.5 20C16 14 14.5 11 11 11L6 11Z'),
    rect(3.5, 4, 2.5, 9, R(1, p, 1.25)),
    path('M9.5 6L9.5 11'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'guide-wire': P(3, ['lift'], lift(2, [19, 13.5], 1)),
  'shoulder-joint': P(2, ['swing'], swing(0, [13, 10], 8)),
  'peak-flow-meter': P(4, ['rattle'], rattle(3, [14, 11.75], 1.5)),
  'mucus-suction-catheter': P(6, ['swing'], swing(ALL, [12.25, 12.17], 5)),
  'nose-clip': P(3, ['press'], press(ALL, [12, 11.94], 1)),
  'anesthesia-vaporizer': P(6, ['swing'], swing(2, [12, 6], 20)),
  tourniquet: P(4, ['swing'], swing([2, 3], [12, 5], 14)),
  'oral-airway': P(3, ['lift'], lift(ALL, [12.08, 12], 1)),
}
