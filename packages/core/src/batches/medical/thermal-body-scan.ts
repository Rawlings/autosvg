// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'thermal-body-scan': 'medical',
  'portable-x-ray-machine': 'medical',
  'radiology-workstation': 'medical',
  fluoroscope: 'medical',
  dermatoscope: 'medical',
  'skin-cross-section': 'medical',
  'hair-follicle': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'thermal-body-scan': (p) => [
    round(7.5, 7, 3, p),
    path('M2.5 20L2.5 18A5 5 0 0 1 12.5 18L12.5 20'),
    path(
      'M15.5 13L15.5 5.5A2.5 2.5 0 0 1 20.5 5.5L20.5 13C21.1 13.6 21.5 14.5 21.5 15.5C21.5 17.5 20 19 18 19S14.5 17.5 14.5 15.5C14.5 14.5 14.9 13.6 15.5 13Z',
    ),
    path('M18 8.5L18 15.5'),
  ],
  'portable-x-ray-machine': (p) => [
    rect(3, 12.5, 9, 5, R(2, p, 2.5)),
    round(5, 19.5, 1.5, p),
    round(10.5, 19.5, 1.5, p),
    pline(
      [
        [6, 12.5],
        [6, 3.5],
        [17, 3.5],
        [17, 6.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    poly(
      [
        [15, 6.5],
        [19, 6.5],
        [21, 11.5],
        [13, 11.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'radiology-workstation': (p) => [
    rect(2.5, 3, 19, 15, R(2.5, p, 7.5)),
    path('M12 18L12 21'),
    path('M8 21L16 21'),
    path('M12 6L12 15'),
    path('M7 11c0-2 2-3 5-3s5 1 5 3'),
    path('M7 15c0-2 2-3 5-3s5 1 5 3'),
  ],
  fluoroscope: (p) => [
    path('M15 4L11 4C6.6 4 3 7.6 3 12S6.6 20 11 20L15.32 20'),
    rect(15, 2.5, 5, 4.5, R(1, p, 2.25)),
    poly(
      [
        [16, 17],
        [19, 17],
        [20, 21.5],
        [15, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8 12L21.5 12'),
  ],
  dermatoscope: (p) => [
    round(12, 9, 6, p),
    round(12, 9, 2.5, p),
    rect(9, 15, 6, 6.5, R(2, p, 3)),
    path('M11 18.5L13 18.5'),
  ],
  'skin-cross-section': () => [
    path('M3 8C5 6.5 7 6.5 9 8S13 9.5 15 8S19 6.5 21 8L21 18C21 19.1 20.1 20 19 20L5 20C3.9 20 3 19.1 3 18Z'),
    path('M3 13.5C5 12 7 12 9 13.5S13 15 15 13.5S19 12 21 13.5'),
    path('M9.48 13.83C10 9 10 6 14 3'),
  ],
  'hair-follicle': () => [
    path('M2.5 10L7.5 10'),
    path('M16.5 10L21.5 10'),
    path('M7.5 10L7.5 16C6.5 17 6 18 6 18.5C6 22.5 15 22.5 15 18.5C15 18 14.5 17 13.5 16L13.5 10'),
    path('M10.5 18.5L10.5 10C10.5 6 12.5 3.5 16.5 2.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'thermal-body-scan': P(4, ['rise'], lift(3, [18, 12], 1.2)),
  'portable-x-ray-machine': P(5, ['press'], press(4, [17, 6.5], 1)),
  'radiology-workstation': P(6, ['flicker'], flicker([4, 5], [12, 11.5])),
  fluoroscope: P(4, ['swing'], swing([0, 1, 2], [11, 12], 8)),
  dermatoscope: P(4, ['flicker'], flicker(1, [12, 9])),
  'skin-cross-section': P(3, ['swing'], swing(2, [10, 13], 10)),
  'hair-follicle': P(4, ['swing'], swing(3, [10.5, 18.5], 6)),
}
