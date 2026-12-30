// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'catheter-balloon': 'medical',
  'holter-monitor': 'medical',
  'implanted-defibrillator': 'medical',
  'heart-lung-machine': 'medical',
  'angiography-arm': 'medical',
  'blood-clot': 'medical',
  'plaque-clogged-artery': 'medical',
  'pulse-oximeter': 'medical',
  'mechanical-heart-valve': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'catheter-balloon': (p) => [
    rect(2.5, 9.5, 3, 5, R(1, p, 1.5)),
    path('M5.5 12L8 12'),
    path('M8 12C10 11 9.5 7 13 7L14 7C17.5 7 17 11 19 12C17 13 17.5 17 14 17L13 17C9.5 17 10 13 8 12Z'),
    path('M19 12L21.5 12'),
  ],
  'holter-monitor': (p) => [
    rect(11, 11, 10, 10, R(2.5, p, 5)),
    round(5.5, 5.5, 2.5, p),
    round(16, 5.5, 2.5, p),
    path('M5.5 8C5.5 13 7.5 16 11 16'),
    path('M16 8L16 11'),
    path('M13.5 16L15 16L16 14L17.2 18L18 16L18.5 16'),
  ],
  'implanted-defibrillator': () => [
    path('M4 14C4 11 5.5 9 8 9L15 9C18 9 19.5 11 19.5 14C19.5 18 16 21 11.5 21S4 18 4 14Z'),
    path('M7 9.11L7 6C7 5 7.5 4.5 8.5 4.5L13.5 4.5C14.5 4.5 15 5 15 6L15 9'),
    path('M15 6C17 2.5 20.5 2.5 20 6.5'),
    path('M12.3 11.5L9.8 15L12.8 15L10.3 18.5'),
  ],
  'heart-lung-machine': (p) => [
    rect(2.5, 4, 8, 16, R(2, p, 4)),
    round(6.5, 8.5, 2, p),
    round(6.5, 15.5, 2, p),
    path('M18 16C16 14.8 14.5 13.5 14.5 11.7A1.8 1.8 0 0 1 18 11A1.8 1.8 0 0 1 21.5 11.7C21.5 13.5 20 14.8 18 16Z'),
    path('M10.5 7L15.5 7C17 7 18 8.3 18 11'),
    path('M10.29 19L15.5 19C17.2 19 18 17.8 18 16'),
  ],
  'angiography-arm': (p) => [
    path('M12 4.5L10.5 4.5A7.5 7.5 0 0 0 10.5 19.5L12 19.5'),
    rect(12, 2.5, 7, 4, R(1, p, 2)),
    rect(12, 17.5, 7, 4, R(1, p, 2)),
    path('M8 14L21.5 14'),
    round(18.5, 10.5, 1.5, p),
    path('M9 11L14 11'),
  ],
  'blood-clot': (p) => [
    path('M2.5 4L21.5 4'),
    path('M2.5 20L21.5 20'),
    path('M9 20C8 17.5 8.5 16 10.5 14.5C11 12 12 9.5 14.5 10S16.5 12.5 18 14S20.5 17.5 19.5 20'),
    round(5.5, 9.5, 2, p),
    dot(12.5, 16),
    dot(15.5, 14.5),
  ],
  'plaque-clogged-artery': () => [
    path('M2.5 4L21.5 4'),
    path('M2.5 20L21.5 20'),
    path('M5 4C6 4 6.5 7.5 8.5 8S10.5 7 12 7.5S13.5 10.5 15.5 10.5S18 4 19.5 4'),
    path('M5 20C6.5 20 7 15 9.5 14.5S12 15.5 13.5 15S17 20 19 20'),
  ],
  'pulse-oximeter': (p) => [
    rect(6, 2.5, 12, 14, R(3, p, 6)),
    path('M8.5 9.5L10.2 9.5L11.5 6L13 12L14 9.5L15.5 9.5'),
    path('M9 16.5L9 18.5A3 3 0 0 0 15 18.5L15 16.5'),
    path('M10.5 13.5L13.5 13.5'),
  ],
  'mechanical-heart-valve': (p) => [
    round(12, 12, 9.5, p),
    path('M10.5 6C8 6.6 6 9 6 12S8 17.4 10.5 18Z'),
    path('M13.5 6C16 6.6 18 9 18 12S16 17.4 13.5 18Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'catheter-balloon': P(4, ['pop'], pop(2, [13.5, 12], 0.18)),
  'holter-monitor': P(6, ['beat'], pop(5, [16, 16], 0.15)),
  'implanted-defibrillator': P(4, ['beat'], flicker(3, [11.3, 15])),
  'heart-lung-machine': P(6, ['beat'], pop(3, [18, 12.89], 0.15)),
  'angiography-arm': P(6, ['turn'], swing([0, 1, 2], [11, 12], 10)),
  'blood-clot': P(6, ['flow'], lift(3, [5.5, 9.5], 1)),
  'plaque-clogged-artery': P(4, ['beat'], pop(2, [12.25, 4], 0.1), pop(3, [12, 20], 0.1)),
  'pulse-oximeter': P(4, ['beat'], pop(1, [12, 9], 0.15)),
  'mechanical-heart-valve': P(3, ['flap'], pop([1, 2], [12, 12], 0.1)),
}
