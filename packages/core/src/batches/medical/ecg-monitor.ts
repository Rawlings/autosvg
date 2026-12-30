// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ecg-monitor': 'medical',
  'ecg-trace': 'medical',
  'ecg-electrode': 'medical',
  'defibrillator-paddle': 'medical',
  'aed-cabinet': 'medical',
  'heart-valve': 'medical',
  'coronary-stent': 'medical',
  'artery-cross-section': 'medical',
  'vein-valve': 'medical',
  aorta: 'medical',
}

export const recipes: Record<string, Recipe> = {
  'ecg-monitor': (p) => [
    rect(3, 4, 18, 13, R(2.5, p, 6.5)),
    path('M6 11L8.5 11L10 7.5L13 14L14.5 11L18 11'),
    path('M12 17L12 20'),
    path('M8 20L16 20'),
  ],
  'ecg-trace': () => [path('M2.5 13H5c.5-2.5 2.5-2.5 3 0h1l1 2 2-10 2 13 1-5h.5c.8-4 3.7-4 4.5 0h1.5')],
  'ecg-electrode': (p) => [
    round(9.5, 9.5, 7, p),
    round(9.5, 9.5, 2.5, p),
    path('M14.5 14.5C16 16 14.5 18 16 19S18.5 19.5 18.5 19.5'),
    rect(18.5, 17.5, 3, 4, R(1, p, 1.5)),
  ],
  'defibrillator-paddle': (p) => [
    rect(3, 17, 14, 4, R(1.5, p, 2)),
    path('M6 17v-3a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3'),
    path('M10 12C10 9.5 6 10 6 7S9 3 11 3'),
    path('M19 3L16 8.5L20 8.5L17 14'),
  ],
  'aed-cabinet': (p) => [
    rect(3, 6, 18, 15, R(3, p, 7.5)),
    path('M8.5 6V4.5A1.5 1.5 0 0 1 10 3h4a1.5 1.5 0 0 1 1.5 1.5V6'),
    path(
      'M12 18C9 16.2 6.5 14.2 6.5 11.8C6.5 10.2 7.7 9 9.2 9C10.5 9 11.5 9.6 12 10.6C12.5 9.6 13.5 9 14.8 9C16.3 9 17.5 10.2 17.5 11.8C17.5 14.2 15 16.2 12 18Z',
    ),
    path('M12 10.6L11 13.5L13 13.5L11.4 16'),
  ],
  'heart-valve': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 6.5, p),
    path('M12 12c-1.3-2.2-1.3-4.3 0-6.5'),
    path('M12 12C14.5 12 16.3 13.2 17.6 15.2'),
    path('M12 12C10.8 14.2 8.9 15.3 6.4 15.2'),
  ],
  'coronary-stent': () => [
    path('M5 6L19 6C20.5 6 21.5 8.7 21.5 12S20.5 18 19 18L5 18C3.5 18 2.5 15.3 2.5 12S3.5 6 5 6Z'),
    path('M5 6L9 12L13 6L17 12L20.49 7.1'),
    path('M5 18L9 12L13 18L17 12L20.49 16.9'),
  ],
  'artery-cross-section': () => [
    path('M6.5 9C8.5 9 10 11.7 10 15S8.5 21 6.5 21S3 18.3 3 15S4.5 9 6.5 9Z'),
    path('M6.5 12.5C7.2 12.5 7.7 13.6 7.7 15S7.2 17.5 6.5 17.5S5.3 16.4 5.3 15S5.8 12.5 6.5 12.5Z'),
    path('M6.5 9C13 9 13 3 19 3'),
    path('M6.5 21C16 21 15 11 21 10'),
  ],
  'vein-valve': () => [
    path('M5 3L5 21'),
    path('M19 3L19 21'),
    path('M5 14.5C8 13.5 10 11.5 10.8 7.5'),
    path('M19 14.5C16 13.5 14 11.5 13.2 7.5'),
    path('M12 20.5L12 15'),
    path('M10 17L12 15L14 17'),
  ],
  aorta: () => [
    path('M5 19v-7a7 7 0 0 1 14 0v9'),
    path('M10 19v-7a2 2 0 0 1 4 0v9'),
    path('M5 19C6.5 20.2 8.5 20.2 10 19'),
    path('M8.24 6.09L7 3'),
    path('M12 5L12 2.5'),
    path('M15.76 6.09L17 3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ecg-monitor': P(4, ['draw'], pop(1, [12, 10.75], 0.1)),
  'ecg-trace': P(1, ['beat'], pop(ALL, [12, 11.5], 0.1)),
  'ecg-electrode': P(4, ['press'], press(1, [9.5, 9.5], 1)),
  'defibrillator-paddle': P(4, ['press'], press([0, 1], [10, 21], 1), flicker(3, [18, 8.5])),
  'aed-cabinet': P(4, ['beat'], pop([2, 3], [12, 13.5], 0.12)),
  'heart-valve': P(5, ['twist'], pop([2, 3, 4], [12, 10.35], 0.1)),
  'coronary-stent': P(3, ['pop'], pop(ALL, [12, 12], 0.12)),
  'artery-cross-section': P(4, ['beat'], pop(1, [6.5, 15], 0.2)),
  'vein-valve': P(6, ['flap'], swing(2, [5, 14.5], 8), swing(3, [19, 14.5], -8), lift([4, 5], [12, 17.75], 1)),
  aorta: P(6, ['beat'], pop(ALL, [12, 21], 0.08)),
}
